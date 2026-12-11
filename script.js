/* =========================================
   UFACTORY AI - MAIN JAVASCRIPT
   English + Simplified Chinese
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. CHAT ELEMENTS
    // =====================================

    const chatbox = document.getElementById("chatbox");
    const messages = document.getElementById("messages");
    const input = document.getElementById("userInput");
    const chatContent = document.getElementById("chatContent");
    const languageSelector = document.getElementById("languageSelector");

    let chatInitialized = false;
    let visitorInfo = {};
    let conversationStep = "name";
    let isWaiting = false;

    // =====================================
    // OPTIONAL AI API CONNECTION (SAFE PLACEHOLDER)
    // =====================================
    // Keep this blank to use the built-in chatbot below.
    // If you already have a secure backend endpoint, paste its URL here.
    // NEVER put an OpenAI API key in this frontend file.
    // The endpoint should accept POST JSON: { message, language, visitor }
    // and return JSON: { reply: "..." }.
    const AI_API_ENDPOINT = "";

    // =====================================
    // 2. LANGUAGE SETTINGS
    // =====================================

    window.currentLanguage =
        localStorage.getItem("ufactoryLanguage") || "en";

    if (!["en", "zh-CN"].includes(window.currentLanguage)) {
        window.currentLanguage = "en";
    }

    const translations = {
        "zh-CN": {

            // HOMEPAGE
            "INTELLIGENT AUTOMATION": "智能自动化",
            "Welcome to the": "欢迎来到",
            "Future of Robotics.": "机器人技术的未来。",
            "Discover intelligent automation and explore":
                "探索智能自动化，了解",
            "innovative robotic solutions with our AI assistant.":
                "创新的机器人解决方案，并使用我们的 AI 助手。",
            "Get Started →": "立即开始 →",
            "Chat with AI": "与 AI 聊天",
            "✦ Chat with AI": "✦ 与 AI 聊天",
            "Register ↗": "注册 ↗",
            "SMART ROBOTICS · INTELLIGENT AUTOMATION":
                "智能机器人 · 智能自动化",

            // NAVIGATION
            "← Back to Home": "← 返回首页",

            // CHAT HEADER AND INTRO
            "UFACTORY AI Assistant": "UFACTORY AI 助手",
            "Online": "在线",
            "Hello! Welcome to UFACTORY.": "你好！欢迎来到 UFACTORY。",
            "Need help with registration or robotic automation? I'm here to assist you!":
                "需要注册或机器人自动化方面的帮助吗？我很乐意为您提供协助！",
            "Before we get started, I'd love to know a little":
                "在开始之前，我想先了解一些关于你的信息，",
            "about you so I can assist you better!":
                "这样我就能更好地帮助你！",
            "Type your message...": "输入你的消息...",
            "Powered by UFACTORY AI": "由 UFACTORY AI 提供支持",
            "✦ AI is typing...": "✦ AI 正在输入...",

            // CHAT SUGGESTIONS
            "Robotic Assembly": "机器人装配",
            "Product Information": "产品信息",
            "Request a Quotation": "申请报价",
            "Technical Support": "技术支持",
            "What does firmware mean?": "什么是固件？",
            "How do we get extra accessories?": "如何获取额外配件？",
            "How do we fix a calibration problem?": "如何解决校准问题？",
            "Why is the arm skipping programming steps?":
                "为什么机械臂会跳过编程步骤？",
            "What is the difference between X-Arms?":
                "X 系列机械臂有什么区别？",
            "What is Lite 6?": "什么是 Lite 6？",
            "What is the 850 robotic arm?": "什么是 850 机械臂？",

            // REGISTRATION PAGE
            "GET STARTED WITH UFACTORY": "开始使用 UFACTORY",
            "Visitor Registration": "访客注册",
            "Please provide your information below so we can":
                "请在下方提供您的信息，以便我们",
            "better understand your needs and assist you.":
                "更好地了解您的需求并为您提供帮助。",

            "Full Name *": "姓名 *",
            "Email Address *": "电子邮箱 *",
            "Phone Number *": "电话号码 *",
            "Company Name *": "公司名称 *",
            "Country *": "国家 *",
            "Date of Birth": "出生日期",

            "Industry *": "行业 *",
            "Select your industry": "选择您的行业",
            "Manufacturing": "制造业",
            "Automotive": "汽车行业",
            "Electronics": "电子行业",
            "Healthcare": "医疗保健",
            "Education": "教育",
            "Research & Development": "研究与开发",
            "Other": "其他",

            "Reason for Contact *": "联系原因 *",
            "Select a reason": "选择原因",
            "Business Partnership": "商业合作",
            "General Inquiry": "一般咨询",

            "Additional Information": "补充信息",
            "I agree to provide this information for the purpose of responding to my inquiry.":
                "我同意提供这些信息，以便贵公司回复我的咨询。",
            "Submit Registration →": "提交注册 →",

            // REGISTRATION PLACEHOLDERS
            "Enter your full name": "请输入您的姓名",
            "example@email.com": "example@email.com",
            "+1 234 567 890": "+1 234 567 890",
            "Enter company name": "请输入公司名称",
            "Enter your country": "请输入您的国家",
            "Tell us about your project (optional)...":
                "请介绍您的项目（选填）...",

            // VISITOR INFORMATION
            "Could you please enter your name?":
                "请输入您的名字。",
            "That doesn't look like a valid email address. Please try again, or type SKIP.":
                "这个电子邮件地址似乎无效。请重试，或输入 SKIP 跳过。",
            "Perfect! Which company or organization are you representing? You can also type SKIP.":
                "太好了！你代表哪家公司或组织？你也可以输入 SKIP 跳过。",
            "Please enter a valid date of birth.":
                "请输入有效的出生日期。",
            "Please agree before submitting.":
                "提交前请先同意相关条款。",

            // CHATBOT RESPONSES
            "That's a great question! Could you tell me a little more about what you're looking for?":
                "这是个很好的问题！你能告诉我更多你想了解的内容吗？",
            "You're very welcome! 💙 Feel free to ask me anything else about UFACTORY.":
                "不客气！💙 欢迎继续询问任何关于 UFACTORY 的问题。",
            "Hello! Welcome to UFACTORY! ✨\n\nI'm your AI assistant. Before we get started, may I know your name?":
                "你好！欢迎来到 UFACTORY！✨\n\n我是你的 AI 助手。在开始之前，可以告诉我你的名字吗？",

            "Hello": "你好",
            "Welcome back": "欢迎回来",
            "It's lovely to see you again.": "很高兴再次见到你。",
            "How may I assist you today?": "今天我能为你提供什么帮助？",
            "Nice to meet you!": "很高兴认识你！",
            "May I also have your email address?": "可以告诉我你的电子邮件地址吗？",
            "Amazing!": "太棒了！",
            "I've got your information.": "我已经收到你的信息。",
            "I'm ready to help you explore UFACTORY's robotic solutions.":
                "我已准备好帮助你了解 UFACTORY 的机器人解决方案。",
            "Thank you!": "谢谢你！",
            "Thank you for registering!": "感谢你完成注册！",
            "I've received your information.": "我已经收到你的信息。",
            "It's wonderful to have you here!": "很高兴你加入我们！",
            "Please try again.": "请重试。",
            "Registration successful! Welcome, ": "注册成功！欢迎，",

            // FAQ ANSWERS
            "Firmware is the software that controls the robotic arm and helps it operate. You can check for available updates by searching for Settings or Check for Updates in the relevant software.":
                "固件是控制机械臂运行的软件。你可以在相关软件中查找“设置”或“检查更新”，查看是否有可用更新。",

            "You can order additional accessories through the UFACTORY website. Visit https://www.ufactory.cc/ to explore available products and accessories.":
                "你可以通过 UFACTORY 官方网站订购额外配件。访问 https://www.ufactory.cc/ 了解可用的产品和配件。",

            "If your robotic arm has a calibration problem, first check that it is properly powered and connected. Check the relevant model's calibration instructions and software status. Avoid forcing the joints. If the problem continues, contact UFACTORY technical support with your model and error details.":
                "如果机械臂出现校准问题，请先检查电源和连接是否正常。查看相应型号的校准说明和软件状态。请勿强行移动关节。如果问题仍然存在，请联系 UFACTORY 技术支持，并提供型号和错误详情。",

            "If your robotic arm is skipping programming steps, check your program sequence, connection stability, joint limits and error messages. Also check whether the commands are being executed correctly. If the issue continues, contact UFACTORY technical support with your model and program details.":
                "如果机械臂跳过编程步骤，请检查程序顺序、连接稳定性、关节限制和错误信息。同时确认指令是否正确执行。如果问题仍然存在，请联系 UFACTORY 技术支持，并提供型号和程序详情。",

            "The UFACTORY XArm 5 is a 5-joint robotic arm. It is generally suited to budget-conscious projects and applications that need a longer reach and relatively straightforward programming.":
                "UFACTORY XArm 5 是一款五关节机械臂，通常适用于预算有限、需要较长工作范围和相对简单编程的项目。",

            "The UFACTORY XArm 6 is a 6-joint robotic arm. It is commonly used for manufacturing, assembly lines and industrial automation applications.":
                "UFACTORY XArm 6 是一款六关节机械臂，常用于制造、装配线和工业自动化应用。",

            "The UFACTORY XArm 7 is a 7-joint robotic arm. Its additional joint provides greater flexibility, making it useful for laboratory environments and applications that require more complex movements.":
                "UFACTORY XArm 7 是一款七关节机械臂。额外的关节提供了更高的灵活性，适用于实验室环境以及需要复杂运动的应用。",

            "The UFACTORY Lite 6 is designed for desktop automation, education, research and everyday robotic tasks. It is a useful option for simpler automation applications.":
                "UFACTORY Lite 6 专为桌面自动化、教育、研究和日常机器人任务而设计，适用于较简单的自动化应用。",

            "The UFACTORY 850 is a robotic arm with a longer reach, making it suitable for applications that require extended working space and technical precision, including certain welding applications.":
                "UFACTORY 850 是一款具有较长工作范围的机械臂，适用于需要更大工作空间和精确操作的应用，包括某些焊接应用。",

            "Here is the UFACTORY XArm setup guide:\n\nhttps://www.ufactory.cc/upfiles/download/202611/GVZH4V52N5J8.pdf\n\nYou can open the PDF to review the setup instructions.":
                "这是 UFACTORY XArm 安装指南：\n\nhttps://www.ufactory.cc/upfiles/download/202611/GVZH4V52N5J8.pdf\n\n你可以打开 PDF 查看安装说明。",

            "UFACTORY robotic arms support programming and integration options including Python, C++, ROS and ROS 2. The available options depend on the model and software environment.":
                "UFACTORY 机械臂支持 Python、C++、ROS 和 ROS 2 等编程与集成方式。具体支持选项取决于型号和软件环境。",

            "UFACTORY offers several robotic arm models for different applications. The models you've asked about include XArm 5, XArm 6, XArm 7, Lite 6 and 850. Each has different capabilities and intended uses.":
                "UFACTORY 提供多种适用于不同应用的机械臂型号。你询问的型号包括 XArm 5、XArm 6、XArm 7、Lite 6 和 850。每种型号都有不同的功能和用途。",

            // ADDITIONAL CHATBOT KNOWLEDGE
            "What is a robotic arm?": "什么是机械臂？",
            "What can UFACTORY robots do?": "UFACTORY 机器人可以做什么？",
            "How do I choose a robotic arm?": "如何选择机械臂？",
            "Can I use Python with UFACTORY?": "我可以使用 Python 控制 UFACTORY 机械臂吗？",
            "Do UFACTORY robots support ROS?": "UFACTORY 机器人支持 ROS 吗？",
            "How can I get technical support?": "如何获得技术支持？",
            "What should I include when asking for support?": "联系技术支持时应提供哪些信息？",
            "Is a robotic arm safe to use?": "使用机械臂安全吗？",
            "What information is needed for a quotation?": "申请报价需要提供哪些信息？",
            "Can I use a robot for education or research?": "机械臂可以用于教育或研究吗？",
            "How do I troubleshoot a connection problem?": "如何排查连接问题？",
            "Where can I find product information?": "在哪里可以找到产品信息？",

            // GENERAL CHATBOT RESPONSES
            "UFACTORY robotic arms can automate repetitive manufacturing tasks, including assembly, component positioning, pick-and-place operations and material handling.\n\nWhat type of process are you interested in?":
                "UFACTORY 机械臂可以自动完成重复性的制造任务，包括装配、零件定位、拾取与放置以及物料搬运。\n\n你对哪种流程感兴趣？",

            "Pricing depends on the robotic arm model, payload, accessories and your project requirements.\n\nFor an accurate quotation, please contact the UFACTORY sales team through their official website:\nhttps://www.ufactory.cc/":
                "价格取决于机械臂型号、负载能力、配件和项目需求。\n\n如需准确报价，请通过 UFACTORY 官方网站联系销售团队：\nhttps://www.ufactory.cc/",

            "Of course! I'm happy to help. 😊\n\nTell me what issue you're experiencing with your UFACTORY robotic arm, and I'll try to guide you.":
                "当然！我很乐意提供帮助。😊\n\n请告诉我你的 UFACTORY 机械臂遇到了什么问题，我会尽力为你提供指导。",

            "You can register using the Register button on the homepage. Complete the form with your contact and project information.":
                "你可以点击主页上的“注册”按钮进行注册。请填写你的联系方式和项目信息。",

            "UFACTORY robotic arms can help with manufacturing, laboratory research, desktop automation, welding and repetitive production tasks.\n\nWhich application interests you most?":
                "UFACTORY 机械臂可用于制造、实验室研究、桌面自动化、焊接和重复性生产任务。\n\n你对哪种应用最感兴趣？"
        }
    };

    // =====================================
    // 3. TRANSLATION FUNCTION
    // =====================================

    async function translateText(text) {

        if (!text || window.currentLanguage === "en") {
            return text;
        }

        const dictionary = translations[window.currentLanguage];

        if (!dictionary) return text;

        const trimmed = text.trim();
        const normalized = trimmed.replace(/\s+/g, " ");

        if (dictionary[trimmed] !== undefined) {
            return text.replace(trimmed, dictionary[trimmed]);
        }

        if (dictionary[normalized] !== undefined) {
            return text.replace(trimmed, dictionary[normalized]);
        }

        // Personalized chatbot messages
        let match = trimmed.match(
            /^Nice to meet you, (.+)! 😊\n\nMay I also have my email address\?$/i
        );

        if (match) {
            return `很高兴认识你，${match[1]}！😊\n\n可以告诉我你的电子邮件地址吗？`;
        }

        match = trimmed.match(
            /^Nice to meet you, (.+)! 😊\n\nMay I also have your email address\?$/i
        );

        if (match) {
            return `很高兴认识你，${match[1]}！😊\n\n可以告诉我你的电子邮件地址吗？`;
        }

        match = trimmed.match(/^Welcome back, (.+)! ✨/);

        if (match) {
            return `欢迎回来，${match[1]}！✨\n\n很高兴再次见到你。\n\n今天我能为你提供什么帮助？`;
        }

        match = trimmed.match(/^Hello (.+)! ✨ Welcome to UFACTORY\. How can I help you today\?$/);

        if (match) {
            return `你好，${match[1]}！✨ 欢迎来到 UFACTORY。今天我能为你提供什么帮助？`;
        }

        match = trimmed.match(/^Amazing! Thank you, (.+)! ✨/);

        if (match) {
            return `太棒了！谢谢你，${match[1]}！✨\n\n我已经收到你的信息。\n\n我已准备好帮助你了解 UFACTORY 的机器人解决方案。\n\n今天我能为你提供什么帮助？`;
        }

        match = trimmed.match(/^Thank you for registering, (.+)! ✨/);

        if (match) {
            return `感谢你完成注册，${match[1]}！✨\n\n我已经收到你的信息。\n\n很高兴你加入我们！\n\n今天我能为你提供什么帮助？`;
        }

        return text;
    }

    // =====================================
    // 4. TRANSLATE WEBSITE TEXT
    // =====================================

    async function translatePage() {

        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT
        );

        const textNodes = [];

        while (walker.nextNode()) {

            const node = walker.currentNode;
            const parent = node.parentElement;

            if (!parent) continue;

            if (
                parent.closest(
                    "script, style, select, option, #google_translate_element, .message.user"
                )
            ) {
                continue;
            }

            if (!node.textContent.trim()) continue;

            textNodes.push(node);
        }

        for (const node of textNodes) {

            if (node.originalEnglish === undefined) {
                node.originalEnglish = node.textContent;
            }

            node.textContent = await translateText(
                node.originalEnglish
            );
        }

        // INPUT PLACEHOLDERS AND ACCESSIBILITY LABELS

        const elements = document.querySelectorAll(
            "input[placeholder], textarea[placeholder], input[aria-label], button[aria-label]"
        );
        for (const element of elements) {

            for (const attribute of ["placeholder", "aria-label"]) {

                const original = element.getAttribute(attribute);

                if (!original) continue;

                const storageName =
                    "original" +
                    attribute.charAt(0).toUpperCase() +
                    attribute.slice(1);

                if (element.dataset[storageName] === undefined) {
                    element.dataset[storageName] = original;
                }

                element.setAttribute(
                    attribute,
                    await translateText(element.dataset[storageName])
                );
            }
        }

        // DROPDOWN OPTIONS

        const dropdowns = document.querySelectorAll(
            "#industry, #purpose"
        );

        for (const dropdown of dropdowns) {

            for (const option of dropdown.options) {

                if (option.dataset.originalText === undefined) {
                    option.dataset.originalText = option.textContent.trim();
                }

                option.textContent = await translateText(
                    option.dataset.originalText
                );
            }
        }
    }

    // =====================================
    // 5. CHAT MESSAGE SYSTEM
    // =====================================

    function scrollDown() {

        if (chatContent) {
            chatContent.scrollTop = chatContent.scrollHeight;
        }
    }

    // Safely render bot text, clickable URLs, and the approved tutorial video.
    // Do not use innerHTML for chatbot/API/user text.
    function renderBotContent(element, text) {

        element.replaceChildren();

        const urlPattern = /https?:\/\/[^\s<>()]+|(?:\.\/|\/)?register\.html\b/gi;
        const parts = String(text).split(urlPattern);
        const matches = String(text).match(urlPattern) || [];

        parts.forEach(function (part, index) {
            if (part) element.appendChild(document.createTextNode(part));

            if (index >= matches.length) return;

            let rawUrl = matches[index].replace(/[.,!?;:]+$/, "");
            const trailing = matches[index].slice(rawUrl.length);

            // Render only the one approved YouTube tutorial as an embedded video.
            if (rawUrl === "https://www.youtube.com/embed/fZjX9SuUSBY") {
                const frame = document.createElement("iframe");
                frame.src = rawUrl;
                frame.title = "UFACTORY xArm tutorial video";
                frame.loading = "lazy";
                frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
                frame.allowFullscreen = true;
                frame.referrerPolicy = "strict-origin-when-cross-origin";
                frame.style.width = "100%";
                frame.style.aspectRatio = "16 / 9";
                frame.style.border = "0";
                frame.style.borderRadius = "10px";
                element.appendChild(frame);
            } else {
                const link = document.createElement("a");
                link.href = rawUrl;
                link.textContent = rawUrl;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.style.overflowWrap = "anywhere";
                element.appendChild(link);
            }

            if (trailing) element.appendChild(document.createTextNode(trailing));
        });
    }

    async function addMessage(text, sender) {

        if (!messages) return;

        const div = document.createElement("div");

        div.className = "message " + sender;
        div.dataset.original = text;

        const displayText = sender === "bot" ? await translateText(text) : text;

        if (sender === "bot") {
            renderBotContent(div, displayText);
        } else {
            div.textContent = displayText;
        }

        messages.appendChild(div);

        scrollDown();
    }

    function botReply(text, callback) {

        if (!messages) return;

        const typing = document.createElement("div");

        typing.className = "typing";

        typing.textContent =
            window.currentLanguage === "zh-CN"
                ? "✦ AI 正在输入..."
                : "✦ AI is typing...";

        messages.appendChild(typing);

        scrollDown();

        setTimeout(async function () {

            typing.remove();

            await addMessage(text, "bot");

            if (callback) callback();

        }, 700);
    }

    // =====================================
    // 6. SUGGESTED QUESTIONS
    // =====================================

    async function showSuggestions() {

        if (!messages) return;

        const options = [
            "Robotic Assembly",
            "Product Information",
            "Request a Quotation",
            "Technical Support",
            "What does firmware mean?",
            "How do we get extra accessories?",
            "How do we fix a calibration problem?",
            "Why is the arm skipping programming steps?",
            "What is the difference between X-Arms?",
            "What is Lite 6?",
            "What is the 850 robotic arm?"
        ];

        const container = document.createElement("div");

        container.className = "options";

        messages.appendChild(container);

        for (const option of options) {

            const button = document.createElement("button");

            button.dataset.original = option;
            button.textContent = await translateText(option);

            button.addEventListener("click", async function () {

                container.remove();

                await addMessage(option, "user");

                processInformation(option);
            });

            container.appendChild(button);
        }

        scrollDown();
    }

    async function updateInputLanguage() {

        if (!input) return;

        input.placeholder = await translateText(
            "Type your message..."
        );
    }

    // =====================================
    // 7. VISITOR INFORMATION
    // =====================================

    try {

        visitorInfo = JSON.parse(
            sessionStorage.getItem("visitor") || "{}"
        );

    } catch (error) {

        visitorInfo = {};
    }

    function saveVisitor() {

        try {

            sessionStorage.setItem(
                "visitor",
                JSON.stringify(visitorInfo)
            );

        } catch (error) {

            console.error("Could not save visitor information.");
        }
    }

    // =====================================
    // 8. VISITOR INFORMATION COLLECTION
    // =====================================

    function startChat() {

        if (chatInitialized || !messages) return;

        chatInitialized = true;

        if (visitorInfo.name) {

            conversationStep = "complete";

            botReply(
                `Welcome back, ${visitorInfo.name}! ✨

It's lovely to see you again.

How may I assist you today?`,
                showSuggestions
            );

        } else {

            conversationStep = "name";

            botReply(
                "Hello! Welcome to UFACTORY! ✨\n\nI'm your AI assistant. Before we get started, may I know your name?"
            );
        }
    }

    async function processInformation(value) {

        const answer = value.trim();

        // NAME

        if (conversationStep === "name") {

            if (answer.length < 2) {

                botReply("Could you please enter your name?");
                return;
            }

            visitorInfo.name = answer;

            conversationStep = "email";

            botReply(
                `Nice to meet you, ${answer}! 😊\n\nMay I also have your email address?`
            );

            return;
        }

        // EMAIL

        if (conversationStep === "email") {

            if (
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answer)
            ) {

                if (answer.toLowerCase() === "skip") {

                    visitorInfo.email = "Not provided";

                } else {

                    botReply(
                        "That doesn't look like a valid email address. Please try again, or type SKIP."
                    );

                    return;
                }

            } else {

                visitorInfo.email = answer;
            }

            conversationStep = "company";

            botReply(
                "Perfect! Which company or organization are you representing? You can also type SKIP."
            );

            return;
        }

        // COMPANY

                if (conversationStep === "company") {

            visitorInfo.company =
                answer.toLowerCase() === "skip"
                    ? "Not provided"
                    : answer;

            conversationStep = "complete";

            saveVisitor();

            botReply(
                `Amazing! Thank you, ${visitorInfo.name}! ✨

I've got your information.

I'm ready to help you explore UFACTORY's robotic solutions.

How may I assist you today?`,
                showSuggestions
            );

            return;
        }

        // CHAT QUESTIONS

        await respond(answer);
    }

    // =====================================
    // 9. FAQ DATABASE
    // =====================================

    const faqAnswers = [

        {
            keywords: [
                "firmware",
                "software update",
                "update firmware"
            ],
            answer:
                "Firmware is the software that controls the robotic arm and helps it operate. You can check for available updates by searching for Settings or Check for Updates in the relevant software."
        },

        {
            keywords: [
                "accessories",
                "extra accessories",
                "buy accessories",
                "order accessories"
            ],
            answer:
                "You can order additional accessories through the UFACTORY website. Visit https://www.ufactory.cc/ to explore available products and accessories."
        },

        {
            keywords: [
                "calibration",
                "calibration problem",
                "calibrate"
            ],
            answer:
                "If your robotic arm has a calibration problem, first check that it is properly powered and connected. Check the relevant model's calibration instructions and software status. Avoid forcing the joints. If the problem continues, contact UFACTORY technical support with your model and error details."
        },

        {
            keywords: [
                "skipping steps",
                "skip steps",
                "programming steps",
                "missed steps"
            ],
            answer:
                "If your robotic arm is skipping programming steps, check your program sequence, connection stability, joint limits and error messages. Also check whether the commands are being executed correctly. If the issue continues, contact UFACTORY technical support with your model and program details."
        },

        {
            keywords: ["x-arm 5", "xarm 5"],
            answer:
                "The UFACTORY XArm 5 is a 5-joint robotic arm. It is generally suited to budget-conscious projects and applications that need a longer reach and relatively straightforward programming."
        },

        {
            keywords: ["x-arm 6", "xarm 6"],
            answer:
                "The UFACTORY XArm 6 is a 6-joint robotic arm. It is commonly used for manufacturing, assembly lines and industrial automation applications."
        },

        {
            keywords: ["x-arm 7", "xarm 7"],
            answer:
                "The UFACTORY XArm 7 is a 7-joint robotic arm. Its additional joint provides greater flexibility, making it useful for laboratory environments and applications that require more complex movements."
        },

        {
            keywords: ["lite 6", "lite6"],
            answer:
                "The UFACTORY Lite 6 is designed for desktop automation, education, research and everyday robotic tasks. It is a useful option for simpler automation applications."
        },

        {
            keywords: ["850", "xarm 850"],
            answer:
                "The UFACTORY 850 is a robotic arm with a longer reach, making it suitable for applications that require extended working space and technical precision, including certain welding applications."
        },

        {
            keywords: [
                "setup guide",
                "setup instructions",
                "paper guide",
                "manual"
            ],
            answer:
                "Here is the UFACTORY XArm setup guide:\n\nhttps://www.ufactory.cc/upfiles/download/202611/GVZH4V52N5J8.pdf\n\nYou can open the PDF to review the setup instructions."
        },

        {
            keywords: [
                "python",
                "c++",
                "ros",
                "ros2",
                "programming language"
            ],
            answer:
                "UFACTORY robotic arms support programming and integration options including Python, C++, ROS and ROS 2. The available options depend on the model and software environment."
        },

        {
            keywords: [
                "how many arms",
                "different arms",
                "robot models",
                "models",
                "which robot",
                "choose a robot",
                "choose a robotic arm"
            ],
            answer:
                "UFACTORY offers several robotic arm models for different applications. The models you've asked about include XArm 5, XArm 6, XArm 7, Lite 6 and 850. Each has different capabilities and intended uses. To choose a suitable model, compare the required payload, reach, working space, application, and software requirements with the official product specifications."
        },

        {
            keywords: ["what is a robotic arm", "robotic arm meaning", "robot arm definition"],
            answer: "A robotic arm is a programmable mechanical device with joints and links that can move tools or objects through a planned range of motion. It can be programmed to repeat tasks such as positioning, assembly, and pick-and-place operations.",
            zhAnswer: "机械臂是一种可编程的机械装置，由关节和连杆组成，可以按照设定的运动范围移动工具或物体。它可以执行定位、装配和拾取与放置等重复任务。"
        },

        {
            keywords: ["what can ufactory robots do", "robot applications", "applications of robot", "what can it do", "use cases"],
            answer: "UFACTORY robotic arms can be used for tasks such as assembly, pick-and-place, component positioning, material handling, desktop automation, education, and research. The right application depends on the robot model, tooling, workspace, and project requirements.",
            zhAnswer: "UFACTORY 机械臂可用于装配、拾取与放置、零件定位、物料搬运、桌面自动化、教育和研究等任务。适用场景取决于机械臂型号、工具、工作空间和项目需求。"
        },

        {
            keywords: ["python", "python sdk", "use python", "program with python"],
            answer: "UFACTORY robotic arms support programming options such as Python, depending on the model and software environment. Check the official documentation for the SDK and setup instructions that match your exact model and software version.",
            zhAnswer: "根据型号和软件环境，UFACTORY 机械臂支持 Python 等编程方式。请查看与具体型号和软件版本相匹配的官方 SDK 和安装说明。"
        },

        {
            keywords: ["ros 2", "ros2", "ros", "robot operating system"],
            answer: "UFACTORY provides ROS and ROS 2 integration options for supported models and software environments. Confirm the compatible package, ROS distribution, and model in the official documentation before installing.",
            zhAnswer: "UFACTORY 为支持的型号和软件环境提供 ROS 和 ROS 2 集成选项。安装前，请在官方文档中确认兼容的软件包、ROS 发行版和机械臂型号。"
        },

        {
            keywords: ["technical support", "contact support", "get support", "customer service", "help desk"],
            answer: "For model-specific help, contact UFACTORY through its official website: https://www.ufactory.cc/. Include your robot model and a clear description of the issue so the support team can direct you to the appropriate guidance.",
            zhAnswer: "如需针对具体型号的帮助，请通过 UFACTORY 官方网站联系支持团队：https://www.ufactory.cc/。请提供机械臂型号和问题的清晰描述，以便团队提供适当的指导。"
        },

        {
            keywords: ["what information for support", "include when asking for support", "support request", "error details"],
            answer: "When contacting support, include the robot model, software or SDK version, a brief description of what you expected and what happened, any displayed error message or code, and the steps that reproduce the issue. Avoid sharing passwords or API keys.",
            zhAnswer: "联系技术支持时，请提供机械臂型号、软件或 SDK 版本、预期结果与实际情况的简要说明、显示的错误信息或代码，以及重现问题的步骤。请勿分享密码或 API 密钥。"
        },

        {
            keywords: ["robot safety", "safe to use", "safety", "safety precautions"],
            answer: "A robotic arm should only be used according to its official safety instructions and by people who have been properly trained. Keep the workspace clear, use the required safety measures for your setup, and stop operation if something behaves unexpectedly. Follow the manual for your exact model.",
            zhAnswer: "使用机械臂时，应遵循该型号的官方安全说明，并由经过适当培训的人员操作。保持工作区域畅通，根据设备配置采取必要的安全措施；如果出现异常行为，请停止运行。请遵循具体型号的手册。"
        },

        {
            keywords: ["quotation", "quote", "request a quote", "price", "pricing", "cost"],
            answer: "Pricing depends on the model, configuration, accessories, and project requirements. For a quotation, share the intended application, required payload and reach, quantity, and any accessories or integration needs with the UFACTORY sales team through https://www.ufactory.cc/.",
            zhAnswer: "价格取决于型号、配置、配件和项目需求。申请报价时，请通过 https://www.ufactory.cc/ 向 UFACTORY 销售团队提供应用场景、所需负载和工作范围、数量，以及配件或集成需求。"
        },

        {
            keywords: ["education", "school", "research", "laboratory", "lab"],
            answer: "UFACTORY robotic arms can be used in education and research projects, including programming practice, automation demonstrations, and laboratory workflows. Choose a model based on the project's workspace, tooling, and technical requirements.",
            zhAnswer: "UFACTORY 机械臂可用于教育和研究项目，包括编程练习、自动化演示和实验室工作流程。请根据项目的工作空间、工具和技术要求选择型号。"
        },

        {
            keywords: ["connection problem", "robot disconnected", "connection issue", "can't connect", "cannot connect"],
            answer: "For a connection issue, check that the robot and computer are powered, the cable or network connection is secure, and the selected connection settings match your setup. Review the status or error message in the relevant software. If it persists, contact support with your model and connection details.",
            zhAnswer: "遇到连接问题时，请检查机械臂和电脑是否已通电、线缆或网络连接是否牢固，以及连接设置是否与设备配置一致。查看相关软件中的状态或错误信息。如果问题仍然存在，请向技术支持提供型号和连接详情。"
        },

        {
            keywords: ["product information", "product details", "product page", "robot specifications", "specifications"],
            answer: "You can find product information, model details, and official documentation on the UFACTORY website: https://www.ufactory.cc/. Compare the specifications for the exact model and configuration you are considering.",
            zhAnswer: "你可以在 UFACTORY 官方网站 https://www.ufactory.cc/ 查找产品信息、型号详情和官方文档。请比较所考虑的具体型号和配置的规格。"
        },

        // ADDITIONAL FAQs — original FAQ entries above are preserved.

        {
            keywords: ["xarm 5 6 7 difference", "difference between xarm 5 6 7", "degrees of freedom", "dof", "xarm 5 vs 6", "xarm 6 vs 7", "which xarm should i choose"],
            answer: "The main difference is degrees of freedom (DOF), which affects how the arm can orient its tool. xArm 5 has 5 DOF, so one of the tool's x, y, z, roll, pitch, or yaw motions is constrained; it is often used where the tool can stay roughly parallel to a table. xArm 6 is a standard 6-DOF option. xArm 7 adds a joint, giving it more human-arm-like flexibility and helping it reach around obstacles or into harder-to-reach spaces. Choose based on your task, reach, payload, workspace, and required tool orientation.",
            zhAnswer: "主要区别在于自由度（DOF），它会影响末端工具的方向。xArm 5 有 5 个自由度，因此工具的 x、y、z、roll、pitch、yaw 六种运动中有一种受到限制；通常适用于工具大致保持与桌面平行的场景。xArm 6 是标准的 6 自由度选择。xArm 7 多一个关节，运动方式更接近人手臂，也更容易绕过障碍或进入较难到达的位置。请根据任务、工作范围、负载、空间和工具方向要求选择。"
        },

        {
            keywords: ["robot lifespan", "life expectancy", "how long does the arm last", "10000 hours", "parts replaced", "replace parts", "joint failure"],
            answer: "UFACTORY's stated expected service life is about 10,000 operating hours. Parts are generally not intended to be replaced by customers; a common repair issue can involve a joint. The arm may need to be sent to the UFACTORY team in China for repair. A typical turnaround was described as about one month, including roughly two weeks shipping each way and about two weeks for repair. Actual timing depends on the case; contact support for current arrangements."
        },

        {
            keywords: ["standard or customized", "custom version", "customization", "customized robot", "custom robot version", "custom order"],
            answer: "UFACTORY promotes its standard versions. Customization is generally considered for larger orders, approximately 100 units. For a specific project, describe the required changes and quantity to the sales team through https://www.ufactory.cc/."
        },

        {
            keywords: ["robotiq gripper", "gripper compatibility", "compatible grippers", "accessory compatibility", "camera compatibility", "sensor compatibility", "third party device", "third-party devices", "tool end io", "tool-end io", "tool io"],
            answer: "There is not a single complete compatibility list for every accessory, gripper, camera, sensor, or third-party device. Compatibility depends on the model, electrical interface, software, and integration requirements. Ask UFACTORY support to confirm a specific device before purchasing. You can also review UFACTORY's official documentation at https://www.ufactory.cc/."
        },

        {
            keywords: ["s17", "error s17", "status code s17", "s18", "error s18", "status code s18", "error code", "robot error", "fault code", "status code"],
            answer: "For an error or status code, please tell me the exact code displayed (for example, S17 or S18), your robot model, and the serial number. Also include the software/firmware version and what happened just before the error. For safety, stop the robot and follow the official troubleshooting instructions for your model; do not force the joints. Contact support through https://www.ufactory.cc/ if the issue remains."
        },

        {
            keywords: ["firmware compatibility", "software compatibility", "latest firmware", "firmware version", "compatible versions", "sdk compatibility", "which sdk", "software version"],
            answer: "Use the latest firmware and software version listed as compatible with your exact robot model in UFACTORY's official documentation. SDK options are available across the xArm models, but the compatible package and version can depend on the model and environment. Check the official update and compatibility guidance at https://www.ufactory.cc/ before updating."
        },

        {
            keywords: ["maintenance", "warranty", "repair", "spare parts", "replacement parts", "out of warranty", "warranty period"],
            answer: "UFACTORY has described a 1-year limited warranty. Within the warranty period, eligible repairs are free when the arm is used within its recommended use case and warranty terms. Outside warranty, shipping and repair charges may apply; UFACTORY has stated repair labor is not marked up. Routine maintenance recommendations and spare parts availability should be confirmed with support at support@ufactory.us. Spare parts are not generally advertised as a customer self-replacement option."
        },

        {
            keywords: ["choose a robot arm", "select robot arm", "which arm is best", "which model for my project", "robot selection", "how to choose a model"],
            answer: "To choose a robotic arm, consider the task, payload, reach, workspace, required tool orientation/DOF, speed, mounting, accessories, software environment, safety needs, and budget. If you are unsure, book a meeting with our team using the Register page: register.html."
        },

        {
            keywords: [
                "tutorial video",
                "xarm tutorial video",
                "vr tutorial",
                "show tutorial",
                "video tutorial",
                "how to use xarm video",
                "vr controlled xarm",
                "vr xarm",
                "virtual reality xarm",
                "vr video",
                "robot arm tutorial video"
            ],
            answer: "Here is the UFACTORY VR Controlled xArm Robot Arm tutorial video:\n\nhttps://www.youtube.com/embed/fZjX9SuUSBY"
        },

        {
            keywords: ["book a meeting", "schedule a meeting", "sales demo", "book demo", "talk to sales", "meet with ufactory", "meeting"],
            answer: "You can book a meeting with our team through the registration page on this website:\n\nregister.html"
        },

    ];

    function findFAQ(message) {

        const normalizedMessage = message
            .toLowerCase()
            .replace(/[’']/g, "")
            .replace(/[^\p{L}\p{N}]+/gu, " ")
            .trim();

        let bestMatch = null;
        let bestScore = 0;

        for (const faq of faqAnswers) {

            for (const keyword of faq.keywords) {

                const normalizedKeyword = keyword
                    .toLowerCase()
                    .replace(/[’']/g, "")
                    .replace(/[^\p{L}\p{N}]+/gu, " ")
                    .trim();

                if (!normalizedKeyword) continue;

                const escapedKeyword = normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                const keywordPattern = new RegExp("(?:^|\\s)" + escapedKeyword + "(?:$|\\s)", "i");

                if (keywordPattern.test(normalizedMessage)) {
                    const score = normalizedKeyword.length;

                    if (score > bestScore) {
                        bestScore = score;
                        bestMatch = faq;
                    }
                }
            }
        }

        if (!bestMatch) return null;

        if (window.currentLanguage === "zh-CN" && bestMatch.zhAnswer) {
            return bestMatch.zhAnswer;
        }

        return bestMatch.answer;
    }

    // =====================================
    // 10. CHATBOX CONTROLS
    // =====================================

    window.toggleChat = function () {

        if (!chatbox) return;

        chatbox.classList.toggle("active");

        if (chatbox.classList.contains("active")) {

            startChat();

            input?.focus();
        }
    };

    window.openChat = function () {

        if (!chatbox) return;

        chatbox.classList.add("active");

        startChat();

        input?.focus();
    };

    // =====================================
    // 11. SEND CHAT MESSAGE
    // =====================================

    window.sendMessage = async function () {

        if (!input || isWaiting) return;

        const value = input.value.trim();

        if (!value) return;

        input.value = "";

        isWaiting = true;

        try {

            await addMessage(value, "user");

            await processInformation(value);

        } finally {

            isWaiting = false;
        }
    };

    if (input) {

        input.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {

                event.preventDefault();

                window.sendMessage();
            }
        });
    }

    // =====================================
    // 12. CHATBOT RESPONSE SYSTEM
    // =====================================

    async function requestAIResponse(message) {

        // This only works when you already have a secure backend endpoint.
        // A static webpage cannot safely call OpenAI with a secret API key.
        if (!AI_API_ENDPOINT.trim()) return null;

        try {

            const response = await fetch(AI_API_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: message,
                    language: window.currentLanguage,
                                        visitor: {
                        name: visitorInfo.name || "",
                        company: visitorInfo.company || ""
                    }
                })
            });

            if (!response.ok) {
                throw new Error("AI endpoint returned HTTP " + response.status);
            }

            const data = await response.json();
            const reply = typeof data.reply === "string" ? data.reply.trim() : "";

            return reply || null;

        } catch (error) {

            console.warn("AI endpoint unavailable; using built-in answers.", error);
            return null;
        }
    }

    async function respond(message) {

        const text = message.toLowerCase();

        const apiAnswer = await requestAIResponse(message);

        if (apiAnswer) {
            botReply(apiAnswer, showSuggestions);
            return;
        }

        const faqAnswer = findFAQ(message);

        if (faqAnswer) {

            botReply(faqAnswer, showSuggestions);

            return;
        }

        let answer =
            "I'm not certain about that yet. You can book a meeting with our team through the registration page on this website:\n\nregister.html\n\nIf you can share a little more detail, I can also try to help here.";

        if (
            /\b(hello|hi|hey)\b/.test(text)
        ) {

            answer =
                `Hello ${visitorInfo.name || "there"}! ✨ Welcome to UFACTORY. How can I help you today?`;
        }

        else if (
            text.includes("assembly") ||
            text.includes("manufacturing")
        ) {

            answer =
                "UFACTORY robotic arms can automate repetitive manufacturing tasks, including assembly, component positioning, pick-and-place operations and material handling.\n\nWhat type of process are you interested in?";
        }

        else if (
            text.includes("price") ||
            text.includes("cost") ||
            text.includes("quotation")
        ) {

            answer =
                "Pricing depends on the robotic arm model, payload, accessories and your project requirements.\n\nFor an accurate quotation, please contact the UFACTORY sales team through their official website:\nhttps://www.ufactory.cc/";
        }

        else if (
            text.includes("support") ||
            text.includes("help")
        ) {

            answer =
                "Of course! I'm happy to help. 😊\n\nTell me what issue you're experiencing with your UFACTORY robotic arm, and I'll try to guide you.";
        }

        else if (
            text.includes("registration") ||
            text.includes("register")
        ) {

            answer =
                "You can register using the Register button on the homepage. Complete the form with your contact and project information.";
        }

        else if (
            text.includes("application") ||
            text.includes("automation")
        ) {

            answer =
                "UFACTORY robotic arms can help with manufacturing, laboratory research, desktop automation, welding and repetitive production tasks.\n\nWhich application interests you most?";
        }

        else if (text.includes("thank")) {

            answer =
                "You're very welcome! 💙 Feel free to ask me anything else about UFACTORY.";
        }

        botReply(answer, showSuggestions);
    }

    // =====================================
    // 13. REGISTRATION FORM
    // =====================================

    const registrationForm =
        document.getElementById("registrationForm");

    if (registrationForm) {

        registrationForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const status =
                    document.getElementById("formStatus");

                const birthDate =
                    document.getElementById("birthDate")?.value;

                const consent =
                    document.getElementById("consent")?.checked;

                // DATE VALIDATION

                if (
                    birthDate &&
                    new Date(birthDate + "T00:00:00") > new Date()
                ) {

                    status.textContent =
                        window.currentLanguage === "zh-CN"
                            ? "请输入有效的出生日期。"
                            : "Please enter a valid date of birth.";

                    status.className = "form-status error";

                    return;
                }

                // CONSENT VALIDATION

                if (!consent) {

                    status.textContent =
                        window.currentLanguage === "zh-CN"
                            ? "提交前请先同意相关条款。"
                            : "Please agree before submitting.";

                    status.className = "form-status error";

                    return;
                }

                // SAVE VISITOR DETAILS

                visitorInfo = {

                    name:
                        document.getElementById("fullName").value.trim(),

                    email:
                        document.getElementById("email").value.trim(),

                    phone:
                        document.getElementById("phone").value.trim(),

                    company:
                        document.getElementById("company").value.trim(),

                    country:
                        document.getElementById("country").value.trim(),

                    industry:
                        document.getElementById("industry").value,

                    purpose:
                        document.getElementById("purpose").value,

                    message:
                        document.getElementById("message").value.trim(),

                    birthDate: birthDate
                };

                saveVisitor();

                // SUCCESS MESSAGE

                status.textContent =
                    window.currentLanguage === "zh-CN"
                        ? "注册成功！欢迎，" + visitorInfo.name + "！"
                        : "Registration successful! Welcome, " +
                          visitorInfo.name + "!";

                status.className = "form-status success";

                // RESET CHAT

                if (messages) {
                    messages.innerHTML = "";
                }

                chatInitialized = true;
                conversationStep = "complete";

                // OPEN CHAT

                window.openChat();

                botReply(
                    `Thank you for registering, ${visitorInfo.name}! ✨

I've received your information.

It's wonderful to have you here!

How may I assist you today?`,
                    showSuggestions
                );
            }
        );
    }

    // =====================================
    // 14. LIVE CHAT TRANSLATION
    // =====================================

    async function translateExistingMessages() {

        if (!messages) return;

        const chatMessages =
            messages.querySelectorAll(".message.bot");

        for (const message of chatMessages) {

            if (message.dataset.original === undefined) {
                message.dataset.original = message.textContent;
            }

            const translated = await translateText(message.dataset.original);
            renderBotContent(message, translated);
        }
    }

    async function translateExistingButtons() {

        if (!messages) return;

        const buttons =
            messages.querySelectorAll(".options button");

        for (const button of buttons) {

            const original = button.dataset.original;

            if (original) {
                button.textContent = await translateText(original);
            }
        }
    }

    async function translateChatInput() {

        if (!input) return;

        input.placeholder = await translateText(
            "Type your message..."
        );
    }

    async function refreshChatTranslation() {

        await translateExistingMessages();

        await translateExistingButtons();

        await translateChatInput();

        scrollDown();
    }

    // =====================================
    // 15. LANGUAGE SELECTOR
    // =====================================

    if (languageSelector) {

        languageSelector.value = window.currentLanguage;

        languageSelector.addEventListener(
            "change",
            async function () {

                const selectedLanguage = languageSelector.value;

                if (!["en", "zh-CN"].includes(selectedLanguage)) {
                    return;
                }

                window.currentLanguage = selectedLanguage;

                localStorage.setItem(
                    "ufactoryLanguage",
                    selectedLanguage
                );

                document.documentElement.lang =
                    selectedLanguage === "zh-CN"
                        ? "zh-CN"
                        : "en";

                await translatePage();

                await refreshChatTranslation();

                console.log(
                    "Language changed to:",
                    selectedLanguage
                );
            }
        );
    }

    // =====================================
    // 16. INITIALIZE PAGE
    // =====================================

    document.documentElement.lang =
        window.currentLanguage === "zh-CN"
            ? "zh-CN"
            : "en";

    if (languageSelector) {
        languageSelector.value = window.currentLanguage;
    }

    async function initializePage() {

        await translatePage();

        await updateInputLanguage();

        await refreshChatTranslation();
    }

    initializePage();

    // =====================================
    // END OF UFACTORY JAVASCRIPT
    // =====================================

    // =====================================
    // OPTIONAL AI API CONNECTION (SAFE PLACEHOLDER)
    // =====================================
    // Keep this blank to use the built-in chatbot below.
    // If you already have a secure backend endpoint, paste its URL here.
    // NEVER put an OpenAI API key in this frontend file.
    // Put secrets/server settings in a backend .env file instead:
    //   OPENAI_API_KEY=YOUR_API_KEY_HERE
    //   PORT=3000
    // The endpoint should accept POST JSON: { message, language, visitor }
    // and return JSON: { reply: "..." }.

});