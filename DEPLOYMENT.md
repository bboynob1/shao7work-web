# 自动部署说明

当前项目已配置 GitHub Actions 自动部署：

```text
push main -> GitHub Actions -> pnpm build -> rsync dist/ 到服务器
```

工作流文件：

```text
.github/workflows/deploy.yml
```

## 部署目标

| 项目 | 当前值 |
| :-- | :-- |
| GitHub 仓库 | `https://github.com/bboynob1/shao7work-web.git` |
| 服务器域名 | `www.shao7.work` |
| SSH 用户 | `admin` |
| 网站目录 | `/SQ/website/_shao7work/Astro_V1` |
| 构建方式 | GitHub Actions 构建 |
| 服务器职责 | 接收静态文件 |
| nginx reload | 不执行 |

## GitHub Secrets

在 GitHub 仓库进入：

```text
Settings -> Secrets and variables -> Actions -> New repository secret
```

添加这些 Secrets：

| 名称 | 值 |
| :-- | :-- |
| `SERVER_HOST` | `www.shao7.work` |
| `SERVER_USER` | `admin` |
| `SERVER_PORT` | SSH 端口，默认通常是 `22` |
| `SERVER_SSH_KEY` | 部署用 SSH 私钥全文 |

`SERVER_SSH_KEY` 必须是私钥内容，例如从 `-----BEGIN OPENSSH PRIVATE KEY-----` 到 `-----END OPENSSH PRIVATE KEY-----` 的完整文本。

## 服务器需要准备

服务器上要确保 `admin` 用户可以 SSH 登录，并且可以写入网站目录：

```bash
/SQ/website/_shao7work/Astro_V1
```

如果目录不存在，可以先在服务器创建：

```bash
sudo mkdir -p /SQ/website/_shao7work/Astro_V1
sudo chown -R admin:admin /SQ/website/_shao7work/Astro_V1
```

如果你不想改目录 owner，也可以让工作流改成用有权限的部署用户。

## SSH 密钥建议

推荐为 GitHub Actions 单独创建一组部署密钥，不要使用你的个人主 SSH 私钥。

在本地生成：

```bash
ssh-keygen -t ed25519 -C "github-actions-shao7work" -f shao7work_deploy_key
```

把公钥 `shao7work_deploy_key.pub` 添加到服务器：

```bash
cat shao7work_deploy_key.pub
```

将输出内容追加到服务器 `admin` 用户的：

```text
/home/admin/.ssh/authorized_keys
```

然后把私钥 `shao7work_deploy_key` 的完整内容保存到 GitHub Secret：

```text
SERVER_SSH_KEY
```

## 本地首次推送

如果本地还没有关联远程仓库：

```bash
git remote add origin https://github.com/bboynob1/shao7work-web.git
git branch -M main
git add .
git commit -m "Configure automatic deployment"
git push -u origin main
```

如果已经关联过远程仓库：

```bash
git add .
git commit -m "Configure automatic deployment"
git push
```

推送后到 GitHub 仓库的 `Actions` 页面查看部署日志。

## 注意

静态网站部署只需要更新服务器目录里的文件，通常不需要重启 nginx。只有修改 nginx 配置时才需要执行：

```bash
sudo nginx -t
sudo systemctl reload nginx
```
