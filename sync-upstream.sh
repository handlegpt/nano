#!/bin/bash

# 同步上游仓库的脚本
# 使用方法: ./sync-upstream.sh

echo "🔄 开始同步上游仓库..."

# 1. 获取上游仓库的最新更改
echo "📥 获取上游仓库更新..."
git fetch upstream

# 2. 切换到主分支
echo "🌿 切换到主分支..."
git checkout main

# 3. 合并上游更改
echo "🔀 合并上游更改..."
git merge upstream/main

# 4. 推送到你的仓库
echo "📤 推送到你的仓库..."
git push origin main

# 5. 检查冲突
if [ $? -eq 0 ]; then
    echo "✅ 同步完成！"
else
    echo "⚠️  发现冲突，需要手动解决"
    echo "请运行以下命令查看冲突："
    echo "git status"
    echo "git diff"
fi

echo "🎉 同步流程完成！"
