import { GoogleGenAI } from "@google/genai";
import { SALON_CONFIG, REVIEW_PLATFORMS } from "../config/salonData";
import { translations } from "../config/translations";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY is not set. Using a mock response for development.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

interface GenerateReviewOptions {
  rating: number;
  tags: string[];
  language: 'ja' | 'en' | 'zh' | 'ko';
  platform: string;
}

const getSEOKeywords = (): string[] => {
  const { location, seoKeywords } = SALON_CONFIG;
  const locationKeywords = [
    location.ward,
    ...location.nearestStations.map(s => s.name),
    ...location.landmarks.slice(0, 2)
  ];
  return [...locationKeywords, ...seoKeywords.primary.slice(0, 3)];
};

const createPromptForLanguage = (options: GenerateReviewOptions): string => {
  const { rating, tags, language, platform } = options;
  const seoKeywords = getSEOKeywords();
  const platformConfig = REVIEW_PLATFORMS[platform as keyof typeof REVIEW_PLATFORMS];
  const tagsText = tags.join('、');
  
  const languagePrompts = {
    ja: `
あなたは、エステサロン「${SALON_CONFIG.name}」のサービスに${rating >= 4 ? '大変満足した' : '満足した'}顧客です。
${platformConfig.name}に投稿するための、SEO/MEO効果の高い口コミを作成してください。

店舗情報:
- 店名: ${SALON_CONFIG.name}
- 場所: ${SALON_CONFIG.location.ward}${SALON_CONFIG.location.area}（${SALON_CONFIG.location.nearestStations[0].name}${SALON_CONFIG.location.nearestStations[0].distance}）
- 特徴: ${SALON_CONFIG.features.slice(0, 3).join('、')}

レビュー作成条件:
- 星評価: ${rating} / 5
- 特に良かった点: ${tagsText}
- 必ず含めるキーワード: ${seoKeywords.join('、')}

口コミ作成ルール:
1. 地域名（${SALON_CONFIG.location.ward}）と最寄り駅（${SALON_CONFIG.location.nearestStations[0].name}）を自然に含める
2. ${platformConfig.reviewTips?.idealLength || '100〜200文字'}程度の自然な文章
3. 施術名（${tagsText}）を具体的に記載
4. 「${SALON_CONFIG.name}」という店名を1-2回含める
5. リアルな体験談として書く（「〜でした」「〜が良かった」等）
6. MEO効果を意識し、地域検索で見つかりやすいキーワードを自然に配置

生成例:
「${SALON_CONFIG.location.nearestStations[0].name}から${SALON_CONFIG.location.nearestStations[0].distance}の${SALON_CONFIG.name}で${tags[0]}を受けました。${SALON_CONFIG.location.ward}でこんなに良いサロンがあるなんて！${SALON_CONFIG.features[0]}で、${tagsText}が特に素晴らしかったです。」
`,
    en: `
You are a ${rating >= 4 ? 'very satisfied' : 'satisfied'} customer of "${SALON_CONFIG.name}" beauty salon.
Create an SEO/MEO optimized review for ${platformConfig.name}.

Salon Information:
- Name: ${SALON_CONFIG.name}
- Location: ${SALON_CONFIG.location.ward}, near ${SALON_CONFIG.location.nearestStations[0].name} Station
- Features: Private rooms, Professional service

Review Requirements:
- Rating: ${rating} / 5
- Highlights: ${tags.join(', ')}
- Include location keywords: Fukushima-ku, Osaka, ${SALON_CONFIG.location.nearestStations[0].name}

Write a natural 50-100 word review mentioning the location and services specifically.
`,
    zh: `
您是"${SALON_CONFIG.name}"美容沙龙的${rating >= 4 ? '非常满意' : '满意'}顾客。
请为${platformConfig.name}撰写SEO/MEO优化的评论。

评论要求：
- 评分：${rating} / 5
- 重点：${tags.join('、')}
- 包含地点关键词：${SALON_CONFIG.location.ward}、${SALON_CONFIG.location.nearestStations[0].name}

请写50-100字的自然评论，具体提及位置和服务。
`,
    ko: `
당신은 "${SALON_CONFIG.name}" 에스테틱 살롱의 ${rating >= 4 ? '매우 만족한' : '만족한'} 고객입니다.
${platformConfig.name}에 게시할 SEO/MEO 최적화 리뷰를 작성해주세요.

리뷰 요구사항:
- 평점: ${rating} / 5
- 하이라이트: ${tags.join(', ')}
- 위치 키워드 포함: ${SALON_CONFIG.location.ward}, ${SALON_CONFIG.location.nearestStations[0].name}

50-100자 자연스러운 리뷰를 작성해주세요.
`
  };
  
  return languagePrompts[language];
};

export const generateReview = async (options: GenerateReviewOptions): Promise<string> => {
  const { rating, tags, language, platform } = options;
  
  if (!API_KEY || !ai) {
    const seoKeywords = getSEOKeywords();
    const mockTemplates = {
      ja: `${SALON_CONFIG.location.nearestStations[0].name}から${SALON_CONFIG.location.nearestStations[0].distance}の${SALON_CONFIG.name}で${tags[0]}を体験しました。${SALON_CONFIG.location.ward}でこれほど丁寧な施術を受けられるサロンは珍しいです。特に${tags.join('と')}が素晴らしく、${SALON_CONFIG.features[0]}なのでリラックスできました。`,
      en: `Had an amazing ${tags[0]} treatment at ${SALON_CONFIG.name} in ${SALON_CONFIG.location.ward}, just ${SALON_CONFIG.location.nearestStations[0].distance} from ${SALON_CONFIG.location.nearestStations[0].name} Station. The ${tags.join(' and ')} were excellent!`,
      zh: `在${SALON_CONFIG.location.ward}的${SALON_CONFIG.name}体验了${tags[0]}，从${SALON_CONFIG.location.nearestStations[0].name}站步行仅需5分钟。${tags.join('和')}都非常棒！`,
      ko: `${SALON_CONFIG.location.nearestStations[0].name}역에서 ${SALON_CONFIG.location.nearestStations[0].distance} 거리의 ${SALON_CONFIG.name}에서 ${tags[0]} 받았습니다. ${SALON_CONFIG.location.ward}에서 이런 좋은 살롱을 찾기 어려워요!`
    };
    return new Promise(resolve => setTimeout(() => resolve(mockTemplates[language]), 1000));
  }
  
  try {
    const prompt = createPromptForLanguage(options);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating review:", error);
    const errorMessages = {
      ja: "レビューの生成中にエラーが発生しました。",
      en: "Error generating review.",
      zh: "生成评论时出错。",
      ko: "리뷰 생성 중 오류가 발생했습니다."
    };
    return errorMessages[language];
  }
};
