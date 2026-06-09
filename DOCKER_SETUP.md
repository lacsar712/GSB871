# Docker 镜像拉取问题解决方案

## 问题说明
由于网络原因，从Docker Hub拉取镜像可能会超时。

## 解决方案

### 方案1：配置Docker镜像加速器（推荐）

1. 打开 Docker Desktop
2. 进入 Settings (设置) -> Docker Engine
3. 在JSON配置中添加国内镜像源：

```json
{
  "registry-mirrors": [
    "https://docker.mirrors.ustc.edu.cn",
    "https://docker.m.daocloud.io"
  ]
}
```

4. 点击 "Apply & Restart"
5. 重新运行：`docker compose up --build`

### 方案2：手动拉取镜像

依次执行以下命令拉取所需镜像：

```bash
# 拉取PHP镜像
docker pull php:8.1-apache

# 拉取Node镜像
docker pull node:20-alpine

# 拉取Nginx镜像
docker pull nginx:alpine

# 拉取MySQL镜像（如果还没有）
docker pull mysql:8.0
```

拉取成功后，再运行：
```bash
docker compose up --build
```

### 方案3：增加超时时间

如果网络较慢但稳定，可以设置环境变量增加超时时间：

```bash
export DOCKER_CLIENT_TIMEOUT=300
export COMPOSE_HTTP_TIMEOUT=300
docker compose up --build
```

## 验证镜像是否拉取成功

```bash
docker images | grep -E "php|nginx|node|mysql"
```

应该看到类似输出：
```
php          8.1-apache    ...
node         20-alpine     ...
nginx        alpine        ...
mysql        8.0           ...
```

## 启动项目

当所有镜像准备就绪后：

```bash
cd /Users/zhanghaoxin/Documents/_dev/prompt/prompt-871
docker compose up --build -d
```

等待容器启动完成（约2-3分钟），然后访问：
- 前端：http://localhost:3871
- 后端：http://localhost:8871

## 常见问题

**Q: 镜像拉取一直卡住？**
A: 尝试重启Docker Desktop，或者更换不同的镜像源

**Q: 端口被占用？**
A: 修改docker-compose.yml中的端口映射

**Q: 容器启动失败？**
A: 查看日志：`docker compose logs -f`
