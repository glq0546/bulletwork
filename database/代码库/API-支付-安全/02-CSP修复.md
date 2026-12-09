# CSP修复

- **问题标题**：PayPal、API或页面资源被Content Security Policy拦截
- **现象**：PayPal、API或页面资源被Content Security Policy拦截。
- **解决方案**：在vercel.json中更新CSP策略；加入PayPal SDK白名单；修复Worker路由；同步API Key更换。
- **教训**：CSP、安全头、第三方SDK必须一起检查。
