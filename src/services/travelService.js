import { ChatOpenAI } from "@langchain/openai";
class TravelService {
  constructor() {
    this.initLLM();
  }
  initLLM() {
    // 初始化LLM模型
    // 读取环境变量
    const provider = process.env.MODEL_PROVIDER;
    let apiKey, baseURL, model;
    if (provider === "SILICONFLOW") {
      apiKey = process.env.SILICONFLOW_API_KEY;
      baseURL = process.env.SILICONFLOW_API_BASE_URL;
      model = process.env.SILICONFLOW_API_MODEL;
    } else {
      apiKey = process.env.DEEPSEEK_API_KEY;
      baseURL = process.env.DEEPSEEK_API_BASE_URL;
      model = process.env.DEEPSEEK_API_MODEL;
    }
   new ChatOpenAI({
      configuration: {
        apiKey: apiKey,
        baseURL: baseURL,
      },
      model,
      temperature: 0.7,
      streaming: true,
    });
 
  }   
  recommend(city, budget, days) {
  if (budget<100||days<1||days>30) {
   throw new Error("预算不能低于100元，天数必须在1到30天之间");
  }
    }
}

export default new TravelService();
