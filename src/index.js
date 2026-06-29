import express from 'express';
import travelRouter from './routes/travel.js';
import 'dotenv/config';

const app = express();
const port = process.env.PORT || 3300;
// 中间件通过express.json()解析JSON请求体，将解析后的结果赋值给req.body属性
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// 创建一个心跳接口，用于检查服务是否正常
app.get('/api/heartbeat', (req, res) => {
  res.json({
    message: '服务正常运行',
    timestamp: new Date().toISOString(),
  })
});
// 创建一个中间件
app.use('/api/travel', travelRouter);
app.listen(port, () => {
  console.log(`服务地址:http://localhost:${port}`);
});