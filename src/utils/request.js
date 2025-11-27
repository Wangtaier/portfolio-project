import axios from 'axios';

// 创建请求实例，自动拼接基础地址
const request = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL, // 读取环境变量
  timeout: 5000 // 统一超时时间
});

export default request;