# DNS污染

- **问题标题**：ISP对workers.dev解析到错误IP
- **现象**：ISP对workers.dev解析到错误IP，导致访问异常。耗时数小时以上。
- **解决方案**：使用自定义域名，Cloudflare开启橙色代理，配置Worker路由。
- **教训**：workers.dev不稳定时，不要死磕，直接上自定义域名。
