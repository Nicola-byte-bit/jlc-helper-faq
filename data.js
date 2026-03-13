// 小助手问题速查 - 数据文件
// 修改这里的内容，网页会自动更新
// 格式：每个分类是一个 section，包含 cards 数组

const faqData = {
    // 基本信息
    basic: {
        title: "基本信息",
        icon: "📚",
        iconBg: "#dbeafe",
        iconColor: "#1e40af",
        cards: [
            {
                title: "📂 日志目录",
                keywords: "日志 log 目录",
                tags: [],
                content: `<p>Windows 本地日志位置：</p>
<p><code>%appdata%/jlc-assistant/logs</code></p>
<p style="margin-top: 0.5rem; font-size: 0.85rem; color: var(--gray-500);">实际路径：C:\\Users\\用户名\\AppData\\Roaming\\jlc-assistant\\logs</p>`
            },
            {
                title: "📦 软件安装目录",
                keywords: "安装 目录",
                tags: [],
                content: `<p>默认安装路径：</p>
<p><code>C:\\Program Files\\SZJLC\\jlc-assistant</code></p>`
            },
            {
                title: "⬇️ 软件下载",
                keywords: "下载 官网",
                tags: [],
                content: `<p>官网下载：</p>
<p><a href="https://www.jlc.com/portal/appDownloadsWithConfig.html" target="_blank">https://www.jlc.com/portal/appDownloadsWithConfig.html</a></p>
<p style="margin-top: 0.5rem; font-size: 0.85rem; color: var(--gray-500);">旧版本请联系产品经理：周金明</p>`
            }
        ]
    },

    // 登录问题
    login: {
        title: "登录问题",
        icon: "🔐",
        iconBg: "#dbeafe",
        iconColor: "#1e40af",
        cards: [
            {
                title: "2.1 登录页转圈/空白/加载崩溃",
                keywords: "登录 转圈 空白 加载崩溃 页面空白 网络",
                tags: ["network"],
                content: `<p>表现为：登录页面一直转圈、页面空白、提示加载崩溃</p>
<div class="solution">
    <div class="solution-title">✅ 解决方案（按顺序尝试）</div>
    <ol>
        <li><strong>重新连接网络</strong> - 可能是网络断开，ping不通域名</li>
        <li><strong>右键刷新</strong> - 可能是网络一时卡顿</li>
        <li><strong>修改DNS配置：</strong>
            <ul>
                <li>IPv4：<code>223.5.5.5</code> / <code>114.114.114.114</code></li>
                <li>IPv6：<code>2400:3200::1</code> 和 <code>2400:3200:baba::1</code></li>
            </ul>
        </li>
        <li><strong>清理缓存</strong> - <a href="attachments/cleanup.bat" download>下载清理脚本</a></li>
        <li><strong>检查host配置</strong> - 去除无效的host记录</li>
        <li><strong>关闭代理</strong> - 检查系统代理设置</li>
        <li><strong>设置代理服务器</strong> - 在软件右上角设置中配置</li>
        <li><strong>退出杀毒软件</strong> - 可能被拦截</li>
    </ol>
</div>`
            },
            {
                title: "2.6 微信二维码加载不出来",
                keywords: "微信二维码 登录 加载不出来 证书",
                tags: ["cert"],
                content: `<p>表现为：微信二维码无法加载，但浏览器可以正常加载</p>
<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>下载证书：<a href="attachments/wechat_root_cert.cer" download>wechat_root_cert.cer</a></li>
        <li>双击证书文件 → 安装证书</li>
        <li>选择"将所有的证书放入下列存储" → "受信任的根证书颁发机构"</li>
        <li>完成导入后<strong>重启软件</strong></li>
    </ol>
</div>
<div class="info-box"><strong>注意：</strong>该方案在 Win7 32位系统上验证成功</div>`
            }
        ]
    },

    // 打不开软件
    open: {
        title: "打不开软件",
        icon: "❌",
        iconBg: "#fee2e2",
        iconColor: "#991b1b",
        cards: [
            {
                title: "2.2.1 Win10/Win11 打不开",
                keywords: "打不开 win10 win11 win7 权限",
                tags: ["win10", "win11"],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li><strong>安装到C盘</strong> - 复制安装目录到 C:\\Program Files\\ 运行</li>
        <li><strong>检查权限</strong> - 右键安装目录 → 属性 → 安全，修复权限</li>
        <li><strong>关闭杀毒软件</strong> - 可能被拦截，查看是否有弹窗</li>
        <li><strong>检查系统完整性</strong> - 运行 <code>sfc /scannow</code></li>
        <li><strong>检测沙盒/Hyper-V</strong> - 系统功能是否正常</li>
    </ol>
</div>
<div class="info-box"><strong>特殊案例：</strong>有进程但无界面 - 可能是远程软件异常，实际已打开</div>`
            },
            {
                title: "2.2.2 Win7 打不开",
                keywords: "win7 32位 64位 打不开",
                tags: ["win7"],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li><strong>使用32位版本</strong> - Win7部分系统不支持64位</li>
        <li><strong>尝试旧版本</strong> - <a href="https://download.jlc.com/jlchelper/release/3.4.5/JLCPcAssit_setup_3.4.5.zip">下载 3.4.5 版本</a></li>
        <li><strong>添加启动参数</strong> - 快捷方式添加 <code>--no-sandbox --disable-gpu</code></li>
        <li><strong>更新显卡驱动</strong> - 可能缺少独显或显存</li>
    </ol>
</div>`
            },
            {
                title: "2.2.3 权限错误",
                keywords: "权限错误",
                tags: [],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>删除目录：<code>C:\\Users\\用户名\\AppData\\Roaming\\jlc-assistant</code></li>
        <li>卸载软件并重新安装</li>
    </ol>
</div>`
            },
            {
                title: "Mac版安装后找不到软件",
                keywords: "Mac 找不到软件 安装 启动台",
                tags: ["mac"],
                content: `<p>安装后只能每次点击安装包登录</p>
<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>将安装包拖拽到<strong>启动台</strong></li>
        <li>之后即可在启动台正常打开</li>
    </ol>
</div>`
            },
            {
                title: "Mac版无法打开提示恶意软件",
                keywords: "Mac 恶意软件 无法打开",
                tags: ["mac"],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>系统设置 → 隐私与安全性 → 仍要打开</li>
        <li>或参考：<a href="https://support.apple.com/zh-cn/guide/mac-help/mchleab3a043/mac" target="_blank">Apple官方指南</a></li>
    </ol>
</div>`
            },
            {
                title: "Linux版打不开",
                keywords: "Linux 打不开",
                tags: ["linux"],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <p>终端执行：</p>
    <pre>cd /opt/jlc-assistant
nohup sudo ./jlc-assistant --no-sandbox &</pre>
</div>`
            }
        ]
    },

    // 网络异常
    network: {
        title: "网络异常",
        icon: "🌐",
        iconBg: "#d1fae5",
        iconColor: "#065f46",
        cards: [
            {
                title: "DNS被劫持/污染",
                keywords: "DNS 污染 色情网站 劫持",
                tags: ["network"],
                content: `<p>表现为：打开 jlc.com 或 member.jlc.com 跳转到色情网站</p>
<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>修改DNS为：<code>223.5.5.5</code> / <code>114.114.114.114</code></li>
        <li>检测DNS是否被污染：<a href="http://nanshan.hwcdnsre.com/#/zh/userDiagnosisTool?domain=member.jlc.com" target="_blank">华为云DNS诊断</a></li>
    </ol>
</div>`
            },
            {
                title: "代理服务器设置",
                keywords: "代理 代理服务器",
                tags: ["network"],
                content: `<p>适合公司网络有代理的情况</p>
<div class="solution">
    <div class="solution-title">✅ 设置方法</div>
    <ol>
        <li>点击软件右上角 <strong>设置</strong></li>
        <li>填写代理服务器：<code>https=代理服务器IP:端口</code></li>
    </ol>
</div>`
            },
            {
                title: "检查Host配置",
                keywords: "host 配置",
                tags: [],
                content: `<p>历史客户配置了无效host导致无法访问</p>
<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>检查 hosts 文件，删除无效的 jlc 相关配置</li>
        <li>正确配置：<br><code>120.77.149.229 www.jlc.com</code><br><code>120.78.221.231 jlc.com</code></li>
    </ol>
</div>`
            },
            {
                title: "用户在海外/国外",
                keywords: "国外 网络 慢 海外",
                tags: [],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>引导用户设置代理服务器</li>
        <li>或联系运维获取正确的host配置</li>
    </ol>
</div>`
            }
        ]
    },

    // 证书问题
    cert: {
        title: "证书问题",
        icon: "📜",
        iconBg: "#fed7aa",
        iconColor: "#9a3412",
        cards: [
            {
                title: "2.5 滑块异常/证书过期",
                keywords: "滑块 证书过期 错误",
                tags: ["cert"],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li><strong>检查系统时间</strong> - 是否被修改为非当前时间</li>
        <li><strong>安装根证书</strong> - 下载阿里云根证书</li>
        <li><strong>临时跳过验证</strong> - 添加环境变量 <code>NODE_TLS_REJECT_UNAUTHORIZED = 0</code></li>
    </ol>
</div>`
            },
            {
                title: "2.5.2 无可信根证书 (Win7)",
                keywords: "证书 根证书 win7",
                tags: ["cert", "win7"],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案 - 安装中间证书</div>
    <ol>
        <li>下载证书：<a href="attachments/cf_aliyun_root_cert.cer" download>cf_aliyun_root_cert.cer</a></li>
        <li>双击 → 安装证书</li>
        <li>选择"受信任的根证书颁发机构"</li>
        <li>完成导入后<strong>重启软件</strong></li>
    </ol>
</div>
<div class="info-box">参考：<a href="attachments/cert_install_guide.pdf" download>中间证书安装流程.pdf</a> | <a href="attachments/GlobalSign RSA OV SSL CA 2018.crt" download>GlobalSign RSA OV SSL CA 2018.crt</a></div>`
            },
            {
                title: "2.5.2 临时屏蔽证书校验",
                keywords: "证书 临时 屏蔽 环境变量",
                tags: [],
                content: `<div class="solution">
    <div class="solution-title">⚠️ 临时方案（仅限测试）</div>
    <ol>
        <li>添加系统环境变量：<code>NODE_TLS_REJECT_UNAUTHORIZED = 0</code></li>
        <li>设置方式：搜索"环境变量" → 我的电脑 → 属性 → 高级 → 环境变量</li>
    </ol>
</div>`
            }
        ]
    },

    // 页面白屏
    white: {
        title: "页面白屏",
        icon: "⬜",
        iconBg: "#f3f4f6",
        iconColor: "#374151",
        cards: [
            {
                title: "2.6 部分页签白屏",
                keywords: "白屏 页签 崩溃 拼版 图片",
                tags: [],
                content: `<p>表现为：部分功能正常，部分页签打开后白屏</p>
<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li><strong>强制刷新</strong> - 页签上右键 → 强制刷新（可能是代码缓存）</li>
        <li><strong>检查拼版文件</strong> - 拼版过大可能导致渲染崩溃</li>
        <li><strong>检查图片尺寸</strong> - 图片过大会导致预览崩溃（如12000*12000）</li>
        <li><strong>使用64位系统</strong> - 建议升级到64位系统和软件</li>
    </ol>
</div>
<div class="info-box"><strong>提示：</strong>可以用浏览器打开同样页面测试是否也会崩溃，帮助定位问题</div>`
            },
            {
                title: "2.6.1 SMT业务页签白屏",
                keywords: "SMT 开发者模式 报错",
                tags: [],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>在页签上<strong>右键 → 强制刷新</strong></li>
        <li>打开开发者模式查看具体报错</li>
    </ol>
</div>`
            }
        ]
    },

    // 升级问题
    update: {
        title: "升级问题",
        icon: "🔄",
        iconBg: "#e0e7ff",
        iconColor: "#3730a3",
        cards: [
            {
                title: "2.4 一直提示升级",
                keywords: "一直提示升级 升级",
                tags: [],
                content: `<p>原因：安装和使用不是同一个账户</p>
<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li><strong>安装最新版本</strong> - 一劳永逸</li>
        <li><strong>暂时绕过</strong>（不推荐）：
            <ul>
                <li>退出软件</li>
                <li>删除安装目录下的 <code>update</code> 文件夹</li>
                <li>重启软件</li>
            </ul>
        </li>
    </ol>
</div>`
            },
            {
                title: "2.7 部分操作404",
                keywords: "404 新页签",
                tags: [],
                content: `<p>打开新页签时404</p>
<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>安装<strong>最新版本</strong></li>
    </ol>
</div>`
            }
        ]
    },

    // 安装异常
    install: {
        title: "安装异常",
        icon: "⚙️",
        iconBg: "#fee2e2",
        iconColor: "#991b1b",
        cards: [
            {
                title: "2.9 安装提示：驱动器或UNC共享不存在",
                keywords: "安装 驱动器 UNC 共享 权限",
                tags: [],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>检查安装路径是否有<strong>权限</strong></li>
        <li>检查磁盘空间是否<strong>充足</strong></li>
        <li>在控制面板<strong>卸载干净</strong>旧软件</li>
        <li>使用<strong>管理员权限</strong>重新安装</li>
    </ol>
</div>`
            },
            {
                title: "2.9 安装提示：Failed to get 'downloads' path",
                keywords: "安装 downloads path 下载目录",
                tags: [],
                content: `<p>找不到下载目录</p>
<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>新建一个下载目录</li>
        <li>或还原下载目录为默认值</li>
        <li>参考：<a href="https://blog.csdn.net/wangsenling/article/details/148133546" target="_blank">CSDN教程</a></li>
    </ol>
</div>`
            },
            {
                title: "2.3.1 Win7安装64位渲染进程崩溃",
                keywords: "win7 64位 渲染 崩溃",
                tags: ["win7"],
                content: `<div class="solution">
    <div class="solution-title">✅ 解决方案</div>
    <ol>
        <li>使用 <strong>32位版本</strong> 的小助手</li>
    </ol>
</div>`
            }
        ]
    },

    // 其他问题
    other: {
        title: "其他问题",
        icon: "📋",
        iconBg: "#f3f4f6",
        iconColor: "#374151",
        cards: [
            {
                title: "2.9.1 收集日志",
                keywords: "收集日志 log 导出 开发",
                tags: [],
                content: `<div class="solution">
    <div class="solution-title">📂 日志位置</div>
    <p><code>%temp%/../../Roaming/jlc-assistant/logs</code></p>
    <p style="margin-top: 0.5rem;">实际路径：<code>C:\\Users\\用户名\\AppData\\Roaming\\jlc-assistant\\logs</code></p>
</div>
<div class="info-box">打包 logs 文件夹为 zip，转发给开发排查</div>`
            },
            {
                title: "2.9.2 远程协助",
                keywords: "视频 录制 远程 向日葵",
                tags: [],
                content: `<div class="solution">
    <div class="solution-title">✅ 操作步骤</div>
    <ol>
        <li>发送向日葵免安装版给用户</li>
        <li>麻烦用户提供远程访问码</li>
        <li>或者麻烦用户<strong>录制现象视频</strong>辅助debug</li>
    </ol>
</div>`
            },
            {
                title: "特殊案例：member.jlc.com正常，szlcsc.com崩溃",
                keywords: "szlcsc member 浏览器 证书错误",
                tags: [],
                content: `<p>浏览器可以正常打开，但软件打开崩溃</p>
<div class="solution">
    <div class="solution-title">✅ 解决方案（Win7 64位）</div>
    <ol>
        <li>修改快捷方式目标为：<br><code>"C:\\Program Files\\SZLC\\jlc-assistant\\jlc-assistant.exe" --ignore-certificate-errors</code></li>
        <li>重启软件</li>
    </ol>
</div>`
            }
        ]
    }
};
