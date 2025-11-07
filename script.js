// Article data storage
const articles = {
    1: {
        title: "🐍 Easy Ways to Learn Python",
        content: `
            <h1>🐍 Easy Ways to Learn Python</h1>
            <p>Python is a powerful and beginner-friendly programming language. It's easy to learn and widely used in web development, data science, automation, and AI.</p>

            <h3>1. Start with Basic Concepts</h3>
            <p>Understanding Python basics is essential. Begin with variables, data types, and operators.</p>
            <ul>
                <li>Variables and data types (strings, integers, lists)</li>
                <li>Basic operators (arithmetic, comparison, logical)</li>
                <li>Input and output functions</li>
                <li>Comments and code documentation</li>
            </ul>

            <h3>2. Use Online Resources</h3>
            <p>Free online platforms like Codecademy, W3Schools, and Python.org tutorials are very helpful.</p>
            <ul>
                <li>Watch YouTube tutorials (available in multiple languages)</li>
                <li>Use interactive coding platforms</li>
                <li>Read official Python documentation</li>
                <li>Solve practice problems regularly</li>
            </ul>

            <h3>3. Practice Daily</h3>
            <p>Consistency is most important. Practice coding for at least 30 minutes daily. Build small projects like calculators, to-do lists, or simple games.</p>

            <h3>4. Build Projects</h3>
            <p>Building real projects helps you gain practical knowledge. Start with simple automation scripts and gradually move to complex projects.</p>

            <h3>5. Join the Community</h3>
            <p>Join Python communities, ask questions on forums, and read others' code. Explore open-source projects on GitHub.</p>

            <p><strong>Pro Tip:</strong> Don't be afraid of error messages! Learning from errors is an important part of programming. Every error teaches you something new.</p>
        `
    },
    2: {
        title: "🌐 How to Build a Website",
        content: `
            <h1>🌐 How to Build a Website</h1>
            <p>Building your own website is now very easy. With basic HTML, CSS, and some practice, you can create a professional website.</p>

            <h3>1. Start with HTML</h3>
            <p>HTML (HyperText Markup Language) creates the structure of a website. This is the most basic and important step.</p>
            <ul>
                <li>Learn HTML tags (headings, paragraphs, links, images)</li>
                <li>Understand basic structure (html, head, body tags)</li>
                <li>Use semantic HTML</li>
                <li>Learn about forms and inputs</li>
            </ul>

            <h3>2. Style with CSS</h3>
            <p>Make your website attractive with CSS (Cascading Style Sheets). Colors, fonts, and layouts are all controlled by CSS.</p>
            <ul>
                <li>Learn selectors and properties</li>
                <li>Customize colors and fonts</li>
                <li>Use Flexbox and Grid layouts</li>
                <li>Create responsive designs</li>
            </ul>

            <h3>3. Use Free Tools</h3>
            <p>Use free code editors like VS Code. Host your website for free on GitHub Pages or Netlify.</p>

            <h3>4. Build Practice Projects</h3>
            <p>Start with simple projects: Personal portfolio, landing page, or blog. You'll improve with practice.</p>

            <h3>5. Online Resources</h3>
            <p>Learn from W3Schools, MDN Web Docs, and YouTube tutorials. Free courses are also available.</p>

            <p><strong>Quick Start:</strong> First create a simple HTML page, then add CSS, and gradually add more features.</p>
        `
    },
    3: {
        title: "📝 Understanding HTML Tags",
        content: `
            <h1>📝 Understanding HTML Tags</h1>
            <p>HTML tags are the building blocks of a website. Each tag has a specific purpose and they structure the content.</p>

            <h3>1. Basic Structure Tags</h3>
            <p>These tags are present in every HTML document and provide the basic structure.</p>
            <ul>
                <li>&lt;html&gt; - Wraps the entire document</li>
                <li>&lt;head&gt; - Contains metadata and links</li>
                <li>&lt;body&gt; - Contains visible content</li>
                <li>&lt;title&gt; - Defines the page title</li>
            </ul>

            <h3>2. Heading Tags</h3>
            <p>Organize content with headings. From &lt;h1&gt; to &lt;h6&gt;, where h1 is the most important.</p>
            <ul>
                <li>&lt;h1&gt; - Main heading (use only once per page)</li>
                <li>&lt;h2&gt; - Sub-headings</li>
                <li>&lt;h3&gt; to &lt;h6&gt; - Smaller headings</li>
            </ul>

            <h3>3. Text Formatting Tags</h3>
            <p>For formatting text: &lt;p&gt; (paragraph), &lt;strong&gt; (bold), &lt;em&gt; (italic), &lt;br&gt; (line break).</p>

            <h3>4. Link and Image Tags</h3>
            <p>&lt;a href="url"&gt; for creating links. &lt;img src="image.jpg" alt="description"&gt; for adding images.</p>

            <h3>5. List Tags</h3>
            <p>Create lists with &lt;ul&gt; (unordered list), &lt;ol&gt; (ordered list), and &lt;li&gt; (list items).</p>

            <h3>6. Division and Span</h3>
            <p>&lt;div&gt; is a block-level container and &lt;span&gt; is an inline container. They are used for styling and grouping.</p>

            <p><strong>Remember:</strong> Every opening tag should have a closing tag (except for some exceptions like &lt;br&gt;, &lt;img&gt;).</p>
        `
    },
    4: {
        title: "🌅 Benefits of Waking Up Early",
        content: `
            <h1>🌅 Benefits of Waking Up Early</h1>
            <p>An early morning routine can transform your life. Waking up early leads to amazing improvements in health, productivity, and mental wellness.</p>

            <h3>1. Better Mental Health</h3>
            <p>The peaceful morning time is perfect for meditation and planning. It reduces stress and provides a positive mindset.</p>
            <ul>
                <li>Better focus in a peaceful environment</li>
                <li>Morning sunlight provides vitamin D</li>
                <li>Reduces depression and anxiety</li>
                <li>Time to plan your day</li>
            </ul>

            <h3>2. Improved Productivity</h3>
            <p>Morning time is the most productive. Your brain is fresh and there are fewer distractions.</p>
            <ul>
                <li>Complete important tasks first</li>
                <li>Get uninterrupted work time</li>
                <li>Stay ahead during the day</li>
                <li>Helps achieve goals</li>
            </ul>

            <h3>3. Better Physical Health</h3>
            <p>Waking up early gives you time for exercise. A regular morning routine also improves your sleep cycle.</p>

            <h3>4. Healthy Breakfast</h3>
            <p>Waking up early allows you to prepare and eat a proper breakfast. This boosts energy levels and metabolism.</p>

            <h3>5. More Personal Time</h3>
            <p>Use the extra morning time for your hobbies, reading, or self-care.</p>

            <p><strong>How to Start:</strong> Gradually start waking up 15-20 minutes earlier. Keep your alarm clock away from bed and reduce screen time before sleeping.</p>
        `
    },
    5: {
        title: "🥗 What to Include in Your Diet",
        content: `
            <h1>🥗 What to Include in Your Diet</h1>
            <p>Balanced nutrition is essential for a healthy diet. Eating the right foods improves energy, immunity, and overall health.</p>

            <h3>1. Proteins - Body's Building Blocks</h3>
            <p>Proteins are essential for muscles, bones, and tissues. Make sure to include adequate protein in your daily diet.</p>
            <ul>
                <li>Eggs - complete protein source</li>
                <li>Lentils and legumes (moong, chickpeas, kidney beans)</li>
                <li>Paneer and dairy products</li>
                <li>Chicken, fish (for non-vegetarians)</li>
                <li>Nuts and seeds (almonds, walnuts, chia seeds)</li>
            </ul>

            <h3>2. Complex Carbohydrates</h3>
            <p>Choose complex carbs for energy. They provide slow-release energy.</p>
            <ul>
                <li>Brown rice and whole wheat</li>
                <li>Oats and quinoa</li>
                <li>Sweet potato</li>
                <li>Whole grain bread</li>
            </ul>

            <h3>3. Fruits and Vegetables</h3>
            <p>Eat 5 servings of fruits and vegetables daily for vitamins, minerals, and fiber. Choose different colored produce.</p>

            <h3>4. Healthy Fats</h3>
            <p>Good fats are important for brain and heart health. Include ghee, olive oil, nuts, and avocado.</p>

            <h3>5. Hydration</h3>
            <p>Water is most important. Drink 8-10 glasses of water daily. Coconut water and herbal teas are also good options.</p>

            <h3>What to Avoid</h3>
            <p>Limit processed foods, excessive sugar, refined flour (maida), and trans fats.</p>

            <p><strong>Simple Tip:</strong> Make your plate colorful - half plate vegetables, one quarter protein, and one quarter carbs.</p>
        `
    },
    6: {
        title: "🧘 Easy Yoga Poses for Beginners",
        content: `
            <h1>🧘 Easy Yoga Poses for Beginners</h1>
            <p>Yoga is an excellent exercise for both body and mind. These simple asanas can be easily practiced at home by beginners.</p>

            <h3>1. Tadasana (Mountain Pose)</h3>
            <p>The most basic and important pose. Improves posture and increases body awareness.</p>
            <ul>
                <li>Stand straight with feet together</li>
                <li>Keep arms straight by your sides</li>
                <li>Relax shoulders, keep chest open</li>
                <li>Hold for 30 seconds to 1 minute</li>
            </ul>

            <h3>2. Vrikshasana (Tree Pose)</h3>
            <p>Improves balance and concentration. Strengthens legs.</p>
            <ul>
                <li>Stand on one foot</li>
                <li>Place other foot on thigh</li>
                <li>Hands above head in namaste position</li>
                <li>Practice on both sides</li>
            </ul>

            <h3>3. Bhujangasana (Cobra Pose)</h3>
            <p>Makes back flexible, strengthens spine. A chest-opening pose.</p>

            <h3>4. Balasana (Child's Pose)</h3>
            <p>Relaxation pose. Perfect for stress relief. Stretches back and shoulders.</p>

            <h3>5. Shavasana (Corpse Pose)</h3>
            <p>Final relaxation pose. Must do at the end of every yoga session. Provides complete relaxation.</p>

            <h3>Benefits of Yoga</h3>
            <p>Improves flexibility, strength, and balance. Reduces stress and anxiety. Provides better sleep and mental clarity.</p>

            <p><strong>Getting Started:</strong> Practice 15-20 minutes daily. Do on empty stomach. Wear comfortable clothes. Use a yoga mat.</p>
        `
    },
    7: {
        title: "🎬 Best Free Video Editing Apps",
        content: `
            <h1>🎬 Best Free Video Editing Apps</h1>
            <p>Video editing has become very easy now. These free apps help create professional-quality videos.</p>

            <h3>1. CapCut (Mobile & PC)</h3>
            <p>Perfect app for beginners. User-friendly interface and powerful features.</p>
            <ul>
                <li>Easy-to-use interface</li>
                <li>Trending effects and filters</li>
                <li>Text animations and stickers</li>
                <li>No watermark (in free version)</li>
                <li>Music library included</li>
            </ul>

            <h3>2. DaVinci Resolve (PC)</h3>
            <p>Professional-level free software. Used in Hollywood movies. For everyone from beginners to professionals.</p>
            <ul>
                <li>Advanced color grading</li>
                <li>Professional audio editing</li>
                <li>Visual effects</li>
                <li>Multi-cam editing</li>
            </ul>

            <h3>3. InShot (Mobile)</h3>
            <p>Best for social media content. Perfect for Instagram, YouTube, TikTok videos.</p>

            <h3>4. Shotcut (PC)</h3>
            <p>Open-source and completely free. No watermarks, no limitations. Available on Windows, Mac, Linux.</p>

            <h3>5. KineMaster (Mobile)</h3>
            <p>Powerful editing on mobile. Multiple layers, blending modes, and professional tools.</p>

            <h3>Tips for Beginners</h3>
            <p>Start with a simple app like CapCut. Watch YouTube tutorials. Keep practicing. Start with short videos.</p>

            <p><strong>Pro Tip:</strong> First learn basic cuts and transitions, then move to advanced effects. Avoid over-editing.</p>
        `
    },
    8: {
        title: "💻 Laptop Buying Guide",
        content: `
            <h1>💻 Laptop Buying Guide</h1>
            <p>Buying a laptop is an important decision. Check these factors to choose the right laptop.</p>

            <h3>1. Processor (CPU)</h3>
            <p>The processor is the brain of the laptop. It decides the performance.</p>
            <ul>
                <li>Intel Core i3/i5 or AMD Ryzen 3/5 - For basic use</li>
                <li>Intel Core i7/i9 or AMD Ryzen 7/9 - For heavy tasks</li>
                <li>Choose latest generation processor</li>
                <li>Powerful processor needed for gaming/video editing</li>
            </ul>

            <h3>2. RAM (Memory)</h3>
            <p>More RAM means faster laptop. Important for multitasking.</p>
            <ul>
                <li>4GB - Basic tasks (not recommended)</li>
                <li>8GB - Standard use, good for students</li>
                <li>16GB - Professional work, gaming</li>
                <li>32GB+ - Video editing, 3D work</li>
            </ul>

            <h3>3. Storage</h3>
            <p>SSD (Solid State Drive) is much faster than HDD. Get SSD laptop only.</p>
            <ul>
                <li>256GB SSD - Minimum recommended</li>
                <li>512GB SSD - Ideal for most users</li>
                <li>1TB+ - For large files, games</li>
            </ul>

            <h3>4. Display</h3>
            <p>Screen size and quality are important. Get minimum Full HD (1920x1080). IPS display gives better viewing angles.</p>

            <h3>5. Battery Life</h3>
            <p>Get laptop with minimum 6-8 hours battery backup. Check reviews.</p>

            <h3>6. Build Quality and Weight</h3>
            <p>Metal body is durable. Lightweight laptop is better for travel.</p>

            <h3>7. Budget</h3>
            <p>Fix your budget and choose best value for money laptop. Check sales and offers.</p>

            <p><strong>Pro Tip:</strong> Must read reviews. Get hands-on experience. Check warranty and after-sales service.</p>
        `
    },
    9: {
        title: "🎯 5 Golden Rules of Success",
        content: `
            <h1>🎯 5 Golden Rules of Success</h1>
            <p>Success is not an accident. You can achieve your goals by following these golden rules.</p>

            <h3>1. Set Clear Goals</h3>
            <p>The first condition for success is a clear vision. What you want should be specific.</p>
            <ul>
                <li>Set SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound)</li>
                <li>Create both long-term and short-term goals</li>
                <li>Write down your goals</li>
                <li>Review your goals daily</li>
            </ul>

            <h3>2. Take Consistent Action</h3>
            <p>Consistency is most important. Taking small steps daily gives big results.</p>
            <ul>
                <li>Create and follow a daily routine</li>
                <li>No excuses, take action</li>
                <li>Celebrate small wins</li>
                <li>Maintain momentum</li>
            </ul>

            <h3>3. Continuous Learning</h3>
            <p>Successful people are lifelong learners. Learn something new every day.</p>
            <ul>
                <li>Read books (minimum 20 pages daily)</li>
                <li>Develop skills</li>
                <li>Learn from mentors</li>
                <li>Take lessons from mistakes</li>
            </ul>

            <h3>4. Positive Mindset</h3>
            <p>Attitude is everything. Positive thinking makes challenges easier.</p>
            <ul>
                <li>Replace negative thoughts</li>
                <li>Practice gratitude</li>
                <li>Stay with positive people</li>
                <li>See failures as opportunities</li>
            </ul>

            <h3>5. Hard Work and Discipline</h3>
            <p>There are no shortcuts to success. Hard work and discipline are essential.</p>
            <ul>
                <li>Step out of your comfort zone</li>
                <li>Be ready to make sacrifices</li>
                <li>Avoid distractions</li>
                <li>Maintain focus</li>
            </ul>

            <p><strong>Remember:</strong> Success doesn't come overnight. Be patient, be persistent, and trust the process.</p>
        `
    },
    10: {
        title: "⏰ 7 Time Management Tricks",
        content: `
            <h1>⏰ 7 Time Management Tricks</h1>
            <p>Time is the most valuable resource. You can effectively manage your time with these tricks.</p>

            <h3>1. Prioritize Tasks</h3>
            <p>Do important tasks first. Understand the difference between urgent and important.</p>
            <ul>
                <li>Create a to-do list and arrange in priority order</li>
                <li>Complete MIT (Most Important Tasks) first</li>
                <li>Delegate less important tasks</li>
                <li>Eliminate unnecessary tasks</li>
            </ul>

            <h3>2. Time Blocking Technique</h3>
            <p>Allocate specific time slots for specific tasks. Block them in your calendar.</p>

            <h3>3. Use Pomodoro Technique</h3>
            <p>25 minutes of focused work, then 5 minutes break. This improves concentration.</p>

            <h3>4. Eliminate Distractions</h3>
            <p>Turn off phone notifications. Limit social media. Create a focused environment.</p>
            <ul>
                <li>Keep phone on silent mode during work</li>
                <li>Check emails at specific times</li>
                <li>Create a dedicated workspace</li>
            </ul>

            <h3>5. Learn to Say No</h3>
            <p>Don't say yes to everything. Protect your priorities.</p>

            <h3>6. Batch Similar Tasks</h3>
            <p>Do similar tasks together. This increases efficiency. Batch emails, calls, meetings.</p>

            <h3>7. Plan Your Day Night Before</h3>
            <p>Plan next day at night. You'll be ready in the morning and won't waste time.</p>

            <p><strong>Bonus Tip:</strong> Do weekly reviews. Analyze what you worked on and what needs improvement. Use time tracking apps.</p>
        `
    },
    11: {
        title: "💧 10 Easy Ways to Save Water",
        content: `
            <h1>💧 10 Easy Ways to Save Water</h1>
            <p>Water is life. Water conservation is everyone's responsibility. These simple methods can be easily adopted in daily life.</p>

            <h3>1. Turn Off Taps</h3>
            <p>Turn off taps while brushing teeth, washing dishes, or applying soap.</p>
            <ul>
                <li>Use a mug for water while brushing</li>
                <li>Fill basin with water while shaving</li>
                <li>Don't wash dishes under running water</li>
            </ul>

            <h3>2. Fix Leaks Immediately</h3>
            <p>A dripping tap wastes thousands of liters of water per month. Check pipes and taps regularly.</p>

            <h3>3. Bathe with Bucket</h3>
            <p>Use bucket instead of shower. This saves up to 50% water. If needed, install low-flow shower.</p>

            <h3>4. Use RO Waste Water</h3>
            <p>Use RO purifier waste water for plants, floor cleaning, or car washing.</p>

            <h3>5. Rainwater Harvesting</h3>
            <p>Collect rainwater. Use it later for plants, cleaning, or other purposes.</p>

            <h3>6. Use Washing Machine Smartly</h3>
            <p>Run machine only on full load. Select water-efficient mode.</p>

            <h3>7. Water Plants at Right Time</h3>
            <p>Water in morning or evening. Evaporation is high in afternoon. Use drip irrigation.</p>

            <h3>8. Car Washing</h3>
            <p>Use bucket and sponge instead of pipe. Go to professional car wash that recycles water.</p>

            <h3>9. Save Water in Kitchen</h3>
            <p>Use vegetable washing water for plants. Run dishwasher on full load.</p>

            <h3>10. Spread Awareness</h3>
            <p>Tell family and friends about water conservation. Teach children.</p>

            <p><strong>Remember:</strong> Every drop counts. Start today. Small changes make big impact.</p>
        `
    },
    12: {
        title: "🌳 Why Tree Plantation is Important",
        content: `
            <h1>🌳 Why Tree Plantation is Important</h1>
            <p>Trees are the foundation of our life. Tree plantation is necessary not just for the environment, but for our survival.</p>

            <h3>1. Source of Oxygen</h3>
            <p>Trees produce oxygen that we use for breathing. One large tree provides oxygen for 4 people.</p>
            <ul>
                <li>Oxygen is created through photosynthesis</li>
                <li>They absorb carbon dioxide</li>
                <li>Air quality improves</li>
                <li>Pollution reduces</li>
            </ul>

            <h3>2. Climate Control</h3>
            <p>Trees regulate temperature. They provide shade in summer and keep the environment cool.</p>

            <h3>3. Helps in Rainfall</h3>
            <p>Trees play an important role in the water cycle. More trees lead to better rainfall.</p>

            <h3>4. Prevent Soil Erosion</h3>
            <p>Tree roots hold the soil together. This prevents soil erosion and landslides.</p>

            <h3>5. Home for Wildlife</h3>
            <p>Trees provide shelter for birds, animals, and insects. Biodiversity is maintained.</p>

            <h3>6. Health Benefits</h3>
            <p>Being near trees reduces stress and improves mental health. You get fresh air.</p>

            <h3>7. Economic Benefits</h3>
            <p>Trees provide fruits, wood, and medicines. Property value also increases.</p>

            <h3>8. For Future Generations</h3>
            <p>The trees we plant today will benefit future generations.</p>

            <h3>What Can You Do?</h3>
            <ul>
                <li>Plant trees in your home/society</li>
                <li>Participate in tree plantation drives</li>
                <li>Take care of trees</li>
                <li>Motivate others too</li>
                <li>Plant native species trees</li>
            </ul>

            <p><strong>Start Today:</strong> Plant a tree and take care of it. A small step can bring big change. "The best time to plant a tree was 20 years ago. The second best time is now."</p>
        `
    }
};

// Authentication state
let isLoggedIn = false;
let currentUser = null;

// Track if ad has been loaded
let adLoaded = false;
let currentArticleId = null;
let isTranslated = false;
let originalContent = '';

// Check login status on page load
function checkLoginStatus() {
    const user = localStorage.getItem('user');
    if (user) {
        isLoggedIn = true;
        currentUser = JSON.parse(user);
        showMainContent();
    } else {
        showLoginPage();
    }
}

// Show login page
function showLoginPage() {
    document.getElementById('login-page').classList.remove('hidden');
    document.getElementById('main-content').classList.add('hidden');
    updateAuthButtons(false);
}

// Show main content
function showMainContent() {
    document.getElementById('login-page').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
    updateAuthButtons(true);
}

// Show login from navigation
function showLoginFromNav() {
    handleLogout();
}

// Update auth buttons visibility
function updateAuthButtons(isLoggedIn) {
    const logoutLink = document.getElementById('logout-link');
    const signinLink = document.getElementById('signin-link');
    
    if (logoutLink && signinLink) {
        if (isLoggedIn) {
            logoutLink.classList.remove('hidden');
            signinLink.classList.add('hidden');
        } else {
            logoutLink.classList.add('hidden');
            signinLink.classList.remove('hidden');
        }
    }
}

// Handle email/password login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // For demo purposes, accept any email/password
    if (email && password) {
        const userName = email.split('@')[0];
        currentUser = {
            name: userName.charAt(0).toUpperCase() + userName.slice(1),
            email: email,
            loginMethod: 'email'
        };
        
        localStorage.setItem('user', JSON.stringify(currentUser));
        isLoggedIn = true;
        showMainContent();
    }
}

// Sign in with Google
function signInWithGoogle() {
    // For demo purposes, simulate Google sign-in
    // In production, you would use Google OAuth 2.0
    
    currentUser = {
        name: 'Google User',
        email: 'user@gmail.com',
        loginMethod: 'google'
    };
    
    localStorage.setItem('user', JSON.stringify(currentUser));
    isLoggedIn = true;
    showMainContent();
    
    // Note: To implement real Google Sign-In:
    // 1. Get Google Client ID from Google Cloud Console
    // 2. Replace YOUR_GOOGLE_CLIENT_ID in index.html
    // 3. Use Google Identity Services library
    // Example code:
    /*
    google.accounts.id.initialize({
        client_id: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
        callback: handleGoogleSignIn
    });
    
    google.accounts.id.prompt();
    */
}

// Handle Google Sign-In callback
function handleGoogleSignIn(response) {
    // Decode JWT token to get user info
    const userInfo = JSON.parse(atob(response.credential.split('.')[1]));
    
    currentUser = {
        name: userInfo.name,
        email: userInfo.email,
        loginMethod: 'google',
        picture: userInfo.picture
    };
    
    localStorage.setItem('user', JSON.stringify(currentUser));
    isLoggedIn = true;
    showMainContent();
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('user');
    isLoggedIn = false;
    currentUser = null;
    
    // Reset article view
    document.getElementById('article-detail').classList.add('hidden');
    document.getElementById('article-list').classList.remove('hidden');
    
    showLoginPage();
}

// Show article detail
function showArticle(articleId) {
    const article = articles[articleId];
    if (!article) return;

    currentArticleId = articleId;
    isTranslated = false;
    originalContent = article.content;

    // Hide article list
    document.getElementById('article-list').classList.add('hidden');
    
    // Show article detail
    const articleDetail = document.getElementById('article-detail');
    articleDetail.classList.remove('hidden');
    
    // Load article content
    document.getElementById('article-content').innerHTML = article.content;
    
    // Reset translate button
    const translateBtn = document.getElementById('translate-btn');
    translateBtn.textContent = '🌐 Translate to Hindi';
    translateBtn.disabled = false;
    
    // Load related articles
    loadRelatedArticles(articleId);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Load AdSense ad dynamically (only once per page view)
    if (!adLoaded) {
        loadAdSenseAd();
        adLoaded = true;
    }
}

// Social Media Share Functions
function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(articles[currentArticleId].title);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'width=600,height=400');
}

function shareOnTwitter() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(articles[currentArticleId].title);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${title}`, '_blank', 'width=600,height=400');
}

function shareOnWhatsApp() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(articles[currentArticleId].title);
    window.open(`https://wa.me/?text=${title}%20${url}`, '_blank');
}

function shareOnLinkedIn() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'width=600,height=400');
}

function shareOnTelegram() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(articles[currentArticleId].title);
    window.open(`https://t.me/share/url?url=${url}&text=${title}`, '_blank');
}

function copyArticleLink() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        alert('✅ Link copied to clipboard!');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = url;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('✅ Link copied to clipboard!');
    });
}

// Load Related Articles
function loadRelatedArticles(currentId) {
    const container = document.getElementById('related-articles-container');
    container.innerHTML = '';
    
    // Get current article category
    const currentArticle = articles[currentId];
    const currentCategory = document.querySelector(`[data-article-id="${currentId}"]`)?.dataset.category;
    
    // Find related articles (same category, different article)
    let relatedArticles = [];
    
    // First, try to find articles from the same category
    Object.keys(articles).forEach(id => {
        if (id != currentId) {
            const card = document.querySelector(`[data-article-id="${id}"]`);
            if (card && card.dataset.category === currentCategory) {
                relatedArticles.push({
                    id: id,
                    title: articles[id].title,
                    category: card.dataset.category
                });
            }
        }
    });
    
    // If not enough, add random articles
    if (relatedArticles.length < 3) {
        Object.keys(articles).forEach(id => {
            if (id != currentId && !relatedArticles.find(a => a.id === id)) {
                const card = document.querySelector(`[data-article-id="${id}"]`);
                if (card) {
                    relatedArticles.push({
                        id: id,
                        title: articles[id].title,
                        category: card.dataset.category
                    });
                }
            }
        });
    }
    
    // Show maximum 3 related articles
    relatedArticles.slice(0, 3).forEach(article => {
        const relatedCard = document.createElement('div');
        relatedCard.className = 'related-card';
        relatedCard.innerHTML = `
            <h4>${article.title}</h4>
            <button class="related-btn" onclick="showArticle(${article.id})">Read Article →</button>
        `;
        container.appendChild(relatedCard);
    });
}

// Show article list
function showArticleList() {
    // Hide article detail
    document.getElementById('article-detail').classList.add('hidden');
    
    // Show article list
    document.getElementById('article-list').classList.remove('hidden');
    
    // Clear article content
    document.getElementById('article-content').innerHTML = '';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Load AdSense ad dynamically
function loadAdSenseAd() {
    const adContainer = document.getElementById('ad-container');
    
    // Add "Advertisement" label
    const adLabel = document.createElement('div');
    adLabel.className = 'ad-label';
    adLabel.textContent = 'Advertisement';
    adContainer.appendChild(adLabel);
    
    // Create AdSense ad element
    const adElement = document.createElement('ins');
    adElement.className = 'adsbygoogle';
    adElement.style.display = 'block';
    adElement.setAttribute('data-ad-client', 'ca-pub-XXXXXXXXXXXXXXXX');
    adElement.setAttribute('data-ad-slot', 'XXXXXXXXXX');
    adElement.setAttribute('data-ad-format', 'auto');
    adElement.setAttribute('data-full-width-responsive', 'true');
    
    // Append ad element to container
    adContainer.appendChild(adElement);
    
    // Initialize AdSense (this would normally load the actual ad)
    // In production, you would include: <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>
    // And then call: (adsbygoogle = window.adsbygoogle || []).push({});
    
    try {
        // This line would activate the ad in production
        // (adsbygoogle = window.adsbygoogle || []).push({});
        
        // For demo purposes, show a placeholder
        const placeholder = document.createElement('div');
        placeholder.style.cssText = 'background: #e2e8f0; padding: 40px; border-radius: 8px; margin-top: 10px; text-align: center; color: #64748b;';
        placeholder.innerHTML = '<p><strong>Google AdSense Ad Placeholder</strong></p><p style="font-size: 0.9rem; margin-top: 10px;">Replace data-ad-client and data-ad-slot with your actual AdSense IDs</p><p style="font-size: 0.85rem; margin-top: 5px; color: #94a3b8;">Ad loads only after clicking "Read More" - AdSense policy compliant</p>';
        adContainer.appendChild(placeholder);
    } catch (e) {
        console.log('AdSense not loaded (expected in offline mode)');
    }
}

// Toggle translation between English and Hindi
async function toggleTranslation() {
    const translateBtn = document.getElementById('translate-btn');
    const articleContent = document.getElementById('article-content');
    
    if (isTranslated) {
        // Switch back to English
        articleContent.innerHTML = originalContent;
        translateBtn.textContent = '🌐 Translate to Hindi';
        isTranslated = false;
    } else {
        // Translate to Hindi
        translateBtn.textContent = '⏳ Translating...';
        translateBtn.disabled = true;
        
        try {
            const textToTranslate = articleContent.innerText;
            const translatedText = await translateToHindi(textToTranslate);
            
            // Replace content with translated version
            articleContent.innerHTML = `<div class="translated-content">${translatedText}</div>`;
            translateBtn.textContent = '🌐 Show English';
            translateBtn.disabled = false;
            isTranslated = true;
        } catch (error) {
            console.error('Translation error:', error);
            translateBtn.textContent = '❌ Translation Failed';
            setTimeout(() => {
                translateBtn.textContent = '🌐 Translate to Hindi';
                translateBtn.disabled = false;
            }, 2000);
        }
    }
}

// Translate text to Hindi using Google Translate API
async function translateToHindi(text) {
    // Using Google Translate API (free tier)
    // Note: For production, you should use your own API key
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=${encodeURIComponent(text)}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // Extract translated text from response
        let translatedText = '';
        data[0].forEach(item => {
            if (item[0]) {
                translatedText += item[0];
            }
        });
        
        // Format the translated text with basic HTML structure
        return translatedText.replace(/\n/g, '<br>');
    } catch (error) {
        console.error('Translation API error:', error);
        throw new Error('Translation service unavailable');
    }
}

// Search functionality
function searchArticles() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const articles = document.querySelectorAll('.article-card');
    
    articles.forEach(article => {
        const title = article.querySelector('h2').textContent.toLowerCase();
        const summary = article.querySelector('.summary').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || summary.includes(searchTerm)) {
            article.style.display = 'block';
        } else {
            article.style.display = 'none';
        }
    });
}

// Filter by category
function filterByCategory(category) {
    const articles = document.querySelectorAll('.article-card');
    
    articles.forEach(article => {
        if (category === 'all' || article.dataset.category === category) {
            article.style.display = 'block';
        } else {
            article.style.display = 'none';
        }
    });
    
    // Clear search
    document.getElementById('search-input').value = '';
}

// Show home page
function showHome() {
    hideAllPages();
    document.getElementById('article-list').classList.remove('hidden');
    document.getElementById('search-input').value = '';
    filterByCategory('all');
}

// Show About page
function showAboutPage() {
    hideAllPages();
    document.getElementById('about-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show Contact page
function showContactPage() {
    hideAllPages();
    document.getElementById('contact-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show Privacy Policy page
function showPrivacyPage() {
    hideAllPages();
    document.getElementById('privacy-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show Terms & Conditions page
function showTermsPage() {
    hideAllPages();
    document.getElementById('terms-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Hide all pages
function hideAllPages() {
    document.getElementById('article-list').classList.add('hidden');
    document.getElementById('article-detail').classList.add('hidden');
    document.getElementById('about-page').classList.add('hidden');
    document.getElementById('contact-page').classList.add('hidden');
    document.getElementById('privacy-page').classList.add('hidden');
    document.getElementById('terms-page').classList.add('hidden');
}

// Handle contact form submission
function handleContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;
    
    // In production, send this to your backend
    alert(`Thank you ${name}! Your message has been received. We'll get back to you at ${email} soon.`);
    
    // Reset form
    document.getElementById('contact-form').reset();
}

// Handle newsletter subscription
function handleNewsletter(event) {
    event.preventDefault();
    
    const email = document.getElementById('newsletter-email').value;
    
    // In production, send this to your backend/email service
    alert(`Thank you for subscribing! We'll send updates to ${email}`);
    
    // Reset form
    document.getElementById('newsletter-form').reset();
}

// Toggle dark mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    
    // Save preference
    localStorage.setItem('darkMode', isDark);
    
    // Update button icon
    const button = document.querySelector('.dark-mode-toggle');
    button.textContent = isDark ? '☀️' : '🌙';
}

// Toggle mobile menu
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Load dark mode preference
function loadDarkModePreference() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
        const button = document.querySelector('.dark-mode-toggle');
        if (button) button.textContent = '☀️';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkLoginStatus();
    
    // Show article list by default (only if logged in)
    if (isLoggedIn) {
        document.getElementById('article-list').classList.remove('hidden');
        document.getElementById('article-detail').classList.add('hidden');
    }
    
    // Load dark mode preference
    loadDarkModePreference();
});
