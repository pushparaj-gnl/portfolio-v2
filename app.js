let F = "all";
let EF = "all";
let PF = "all";
let L = "en";

const T = {
  en: {
    n_home: "Home", n_about: "About", n_exp: "Experience", n_proj: "Projects", n_gallery: "Gallery", n_contact: "Contact",
    crumb_home: "Home",
    party: "Social Activist",
    role: "Student Chairman, Rohini College of Engineering and Technology",
    deg: "B.E. – Electronics and Communication Engineering",
    tag: "Learn. Lead. Make a difference.",
    b_meet: "Explore Experience", b_proj: "View Projects", b_resume: "Download Resume", b_join: "Contact me",
    s1: "events successfully organised", s2v: "Student Chairman", s2: "Rohini College of Engineering and Technology", s3: "Electronics and Communication Engineering",
    tk1: "120+ events organised", tk2: "Technical symposiums", tk3: "Teachers’ Day celebrations", tk4: "Industrial visits", tk5: "Paper presentations",

    h_hub: "Explore My World", hub_sub: "Dedicated pages covering my engineering journey, campus leadership, projects, and moments.",
    hb1_b: "Profile & Skills", hb1_t: "About, Vision & Education", hb1_p: "Biography, guiding vision, technical & soft skills matrix, B.E. ECE education, and awards.", hb1_g: "Read my story →",
    hb2_b: "Career & Impact", hb2_t: "Experience & Leadership", hb2_p: "Blood Donation Wing - NTK, NSIC Chennai internships, Students' Chairman & 112+ programs.", hb2_g: "View timeline →",
    hb3_b: "Engineering", hb3_t: "Featured Projects", hb3_p: "CropIQ (AgriSense AI), Smart Lock System, and ongoing ASIC Smart Energy Meter.", hb3_g: "Inspect projects →",
    hb4_b: "Moments", hb4_t: "Gallery & Contact", hb4_p: "Event photography across politics, anchoring, casual & traditional, plus direct contact.", hb4_g: "Open gallery →",

    pg_about_t: "About & Skills", pg_about_p: "Final-year ECE student, elected Students' Chairman, and Social Activist combining engineering with leadership.",
    pg_exp_t: "Experience & Leadership", pg_exp_p: "State-level social coordination, hands-on industry internships, and elected campus leadership.",
    pg_proj_t: "Engineering Projects", pg_proj_p: "Practical hardware and AI/IoT innovations built across embedded systems, smart agriculture, and VLSI.",
    pg_gal_t: "Gallery & Contact", pg_gal_p: "Highlights from campus fests, public addresses, and community outreach — plus ways to connect.",

    h_about: "About me",
    bio1: "An enthusiastic engineering student and student leader who loves taking initiative, organising events, and creating opportunities for fellow students. As a college-level student chairman, he has been actively involved in technical symposiums, Teachers’ Day celebrations, industrial visits, paper presentations, and student activities.",
    bio2: "Passionate about technology, leadership, public speaking, and innovation, he enjoys bringing people together, taking responsibility, and learning through real-world experiences. His journey reflects a mindset of “learn, lead, and make a difference.”",
    c1: "Technical symposiums", c2: "Industrial visits", c3: "Paper presentations", c4: "Public speaking",

    h_vision: "My vision",
    v_stmt: "To become a responsible and impactful individual who uses my knowledge, skills, and innovations to help others, solve real-world problems, and contribute positively to society.",
    h_kural: "Guiding Philosophy", kural_ref: "Thirukkural 619",
    mean: "Even if fate does not favour you, sincere effort will always reward you.",
    p1: "Effort", p1d: "Hard work first. Results follow.",
    p2: "Leadership", p2d: "Take responsibility and bring people together.",
    p3: "Service", p3d: "Create opportunities for fellow students.",

    h_skills: "Skills & Toolkit", skills_sub: "Technical foundations in electronics, embedded systems, and software paired with leadership.",
    sk1_t: "Technical Skills", sk2_t: "Engineering Tools", sk3_t: "Leadership & Soft Skills",
    ss1: "Leadership", ss2: "High Communication Skills", ss3: "Public Speaking", ss4: "Networking", ss5: "Self Learning", ss6: "Team Collaboration", ss7: "Problem Solving",

    h_edu: "Education, Honors & Workshops", sh_edu: "Education",
    ed1_t: "B.E. Electronics & Communication Engineering", ed1_b: "Pursuing", ed1_p: "Rohini College of Engineering and Technology",
    ed2_t: "Higher Secondary Education", ed2_b: "HSC", ed2_p: "Government Higher Secondary School, Kottaram",
    sh_lang: "Languages", lg1_t: "Tamil", lg1_l: "Native", lg2_t: "English", lg2_l: "Professional", lg3_t: "Malayalam", lg3_l: "Manageable",
    sh_awd: "Awards & Workshops",
    aw1_t: "ECE Brand Ambassador Award", aw1_p: "Recognised for outstanding departmental representation, leadership, and student engagement.",
    ws1_t: "Python Full Stack Development with MongoDB", ws1_b: "5-Day Workshop", ws1_p: "Hands-on training in Python backend development, REST APIs, and MongoDB database integration.",
    ws2_t: "Data Structures using Java", ws2_b: "Workshop", ws2_p: "Core algorithmic problem-solving and object-oriented data structures implemented in Java.",

    ef_all: "All Roles", ef_work: "Experience & Internships", ef_lead: "Campus & Civic Leadership",
    sh_work: "Experience & Internships",
    ex1_t: "State Coordinator", ex1_d: "Leadership", ex1_o: "Blood Donation Wing - NTK", ex1_p: "Leading state-wide blood donation awareness, donor coordination, and community outreach initiatives.",
    ex2_t: "Sales Manager Intern", ex2_d: "60 Days", ex2_o: "CHE Store", ex2_p: "Managed customer engagement, store operations, and sales coordination across a 60-day internship.",
    ex3_t: "VLSI Design Intern", ex3_d: "15 Days", ex3_o: "NSIC Chennai", ex3_p: "Gained practical exposure to digital circuit design, RTL workflows, and VLSI verification fundamentals.",
    ex4_t: "Web Development Intern", ex4_d: "15 Days", ex4_o: "NSIC Chennai", ex4_p: "Built responsive web interfaces and explored modern front-end and web application workflows.",
    sh_lead: "Campus & Civic Leadership",
    ld1_t: "Students' Chairman", ld1_p: "Elected student body leader at Rohini College of Engineering and Technology, representing students and driving campus-wide events.",
    ld2_t: "General Secretary of ECE", ld2_p: "Leading department-level technical symposiums, student initiatives, and academic coordination for Electronics & Communication Engineering.",
    ld3_t: "Student Chief Coordinator", ld3_b: "112 Programs", ld3_p: "Orchestrated 112 college programs, cultural fests, technical symposiums, and institutional events.",
    ld4_t: "My Government Campus Ambassador", ld4_b: "Civic Outreach", ld4_p: "Representing civic engagement and youth governance initiatives on campus.",

    pf_all: "All Projects", pf_ai: "AI & IoT", pf_emb: "Embedded", pf_vlsi: "VLSI",
    pr1_b: "AI & IoT", pr1_t: "CropIQ (AgriSense AI)", pr1_p: "AI and IoT-powered smart crop monitoring system delivering real-time environmental sensing and intelligent agricultural insights.",
    pr2_b: "Embedded Systems", pr2_t: "Smart Lock System", pr2_p: "Automated microcontroller-based security access system engineered for reliable smart authentication.",
    pr3_b: "Ongoing • VLSI", pr3_t: "ASIC Smart Energy Meter", pr3_p: "Designing a custom ASIC-based smart energy metering architecture for accurate power monitoring and efficiency.",
    case_btn: "View Case Study →",
    cs_prob: "Problem & Goal", cs_arch: "Approach & Architecture", cs_stack: "Technologies",

    h_gallery: "Gallery", all: "All", politics: "Politics", anchoring: "Anchoring", casual: "Casual", traditional: "Traditional",
    h_contact: "Contact",
    pg_con_t: "Let's Connect", pg_con_p: "Reach out for collaborations, campus initiatives, speaking invitations, or engineering projects.",
    con_apps_h: "Connect via Apps", con_apps_p: "Choose your preferred platform or download my resume directly.",
    app_li: "Pushparaj C • Profile", app_mail: "Direct Email", app_pdf: "Pushparaj_C_Resume.pdf",
    copy_btn: "Copy Email", copied_btn: "Copied! ✓",
    msg_h: "Send a Quick Message", msg_p: "Fill this in to open a pre-addressed email draft directly in your mail app.",
    lbl_name: "Your Name", lbl_topic: "Topic", opt_1: "Collaboration", opt_2: "Event Invitation", opt_3: "Engineering Project", opt_4: "General Inquiry",
    lbl_msg: "Message", btn_send: "Open in Mail App →", home_msg_btn: "Send a Message →"
  },
  ta: {
    n_home: "முகப்பு", n_about: "அறிமுகம்", n_exp: "அனுபவம்", n_proj: "திட்டங்கள்", n_gallery: "படங்கள்", n_contact: "தொடர்பு",
    crumb_home: "முகப்பு",
    party: "சமூக ஆர்வலர்",
    role: "மாணவர் தலைவர், ரோகிணி பொறியியல் மற்றும் தொழில்நுட்பக் கல்லூரி",
    deg: "பி.இ. – மின்னணு மற்றும் தகவல் தொடர்புப் பொறியியல்",
    tag: "கற்போம். வழிநடத்துவோம். மாற்றம் படைப்போம்.",
    b_meet: "அனுபவத்தைப் பார்க்க", b_proj: "திட்டங்களைப் பார்க்க", b_resume: "சுயவிவரம் (PDF)", b_join: "தொடர்புகொள்ள",
    s1: "நிகழ்வுகள் வெற்றிகரமாக ஒருங்கிணைப்பு", s2v: "மாணவர் தலைவர்", s2: "ரோகிணி பொறியியல் மற்றும் தொழில்நுட்பக் கல்லூரி", s3: "மின்னணு மற்றும் தகவல் தொடர்புப் பொறியியல்",
    tk1: "120+ நிகழ்வுகள் ஒருங்கிணைப்பு", tk2: "தொழில்நுட்பக் கருத்தரங்குகள்", tk3: "ஆசிரியர் தின விழா", tk4: "தொழில்துறைப் பயணங்கள்", tk5: "ஆய்வுக் கட்டுரைகள்",

    h_hub: "என் பயணத்தை ஆராயுங்கள்", hub_sub: "பொறியியல் பயணம், மாணவர் தலைமை, திட்டங்கள் மற்றும் நிகழ்வுகளுக்கான தனிப்பக்கங்கள்.",
    hb1_b: "சுயவிவரம் & திறன்கள்", hb1_t: "அறிமுகம், தொலைநோக்கு & கல்வி", hb1_p: "வாழ்க்கை வரலாறு, தொலைநோக்கு, தொழில்நுட்பத் திறன்கள், பி.இ. கல்வி மற்றும் விருதுகள்.", hb1_g: "மேலும் படிக்க →",
    hb2_b: "பணி & தலைமை", hb2_t: "அனுபவம் & தலைமைப் பொறுப்புகள்", hb2_p: "இரத்த தானப் பிரிவு - NTK, NSIC சென்னை பயிற்சிகள், மாணவர் தலைவர் & 112+ நிகழ்வுகள்.", hb2_g: "அனுபவத்தைப் பார்க்க →",
    hb3_b: "பொறியியல்", hb3_t: "முக்கியப் பொறியியல் திட்டங்கள்", hb3_p: "CropIQ (AgriSense AI), ஸ்மார்ட் பூட்டு அமைப்பு மற்றும் ASIC ஸ்மார்ட் மின் அளவி.", hb3_g: "திட்டங்களைப் பார்க்க →",
    hb4_b: "தருணங்கள்", hb4_t: "படங்கள் & தொடர்பு", hb4_p: "அரசியல், நிகழ்ச்சித் தொகுப்பு, இயல்பான மற்றும் பாரம்பரியப் படங்கள் மற்றும் நேரடித் தொடர்பு.", hb4_g: "படங்களைப் பார்க்க →",

    pg_about_t: "அறிமுகம் & திறன்கள்", pg_about_p: "இறுதியாண்டு ECE மாணவர், தேர்ந்தெடுக்கப்பட்ட மாணவர் தலைவர் மற்றும் சமூக ஆர்வலர்.",
    pg_exp_t: "அனுபவம் & தலைமை", pg_exp_p: "மாநில அளவிலான சமூகப் பணி, தொழில்துறைப் பயிற்சிகள் மற்றும் கல்லூரித் தலைமை.",
    pg_proj_t: "பொறியியல் திட்டங்கள்", pg_proj_p: "AI, IoT, உட்பொதிக்கப்பட்ட அமைப்புகள் மற்றும் VLSI துறைகளில் உருவாக்கப்பட்ட புதுமைகள்.",
    pg_gal_t: "படங்கள் & தொடர்பு", pg_gal_p: "கல்லூரி விழாக்கள், பொது உரைகள் மற்றும் சமூகப் பணிகளின் தருணங்கள் — மற்றும் தொடர்பு விவரங்கள்.",

    h_about: "என்னைப் பற்றி",
    bio1: "ஆர்வமிக்க பொறியியல் மாணவரும் மாணவர் தலைவருமான இவர், முன்முயற்சி எடுப்பதிலும், நிகழ்வுகளை ஒருங்கிணைப்பதிலும், சக மாணவர்களுக்கு வாய்ப்புகளை உருவாக்குவதிலும் விருப்பம் கொண்டவர். கல்லூரி அளவிலான மாணவர் தலைவராக, தொழில்நுட்பக் கருத்தரங்குகள், ஆசிரியர் தின விழா, தொழில்துறைக் கல்விச் சுற்றுலா, ஆய்வுக் கட்டுரை சமர்ப்பிப்புகள் மற்றும் மாணவர் செயல்பாடுகளில் தீவிரமாகப் பங்கேற்றுள்ளார்.",
    bio2: "தொழில்நுட்பம், தலைமைப் பண்பு, மேடைப்பேச்சு, புதுமை ஆகியவற்றில் ஆர்வம் கொண்ட இவர், மக்களை ஒன்றிணைப்பதிலும், பொறுப்பேற்பதிலும், நடைமுறை அனுபவங்களின் வழியாகக் கற்பதிலும் மகிழ்கிறார்.",
    c1: "தொழில்நுட்பக் கருத்தரங்குகள்", c2: "தொழில்துறைப் பயணங்கள்", c3: "ஆய்வுக் கட்டுரைகள்", c4: "மேடைப்பேச்சு",

    h_vision: "என் தொலைநோக்கு",
    v_stmt: "எனது அறிவு, திறன்கள் மற்றும் புதுமையான சிந்தனைகளைப் பயன்படுத்தி பிறருக்கு உதவவும், நிஜ வாழ்க்கைப் பிரச்சினைகளுக்குத் தீர்வு காணவும், சமூகத்திற்கு நேர்மறையான பங்களிப்பை வழங்கவும் கூடிய <strong>பொறுப்புள்ள மற்றும் சமூகத்தில் தாக்கத்தை ஏற்படுத்தும் தனிநபராக வளர்வதே எனது நோக்கம்.</strong>",
    h_kural: "வழிகாட்டும் திருக்குறள்", kural_ref: "திருக்குறள் 619",
    mean: "விதி துணை நிற்காவிட்டாலும், உண்மையான முயற்சி நம் உழைப்புக்குரிய பலனைத் தரும்.",
    p1: "முயற்சி", p1d: "முதலில் உழைப்பு. பலன் பின்னால் வரும்.",
    p2: "தலைமை", p2d: "பொறுப்பேற்று மக்களை ஒன்றிணைப்பது.",
    p3: "சேவை", p3d: "சக மாணவர்களுக்கு வாய்ப்புகளை உருவாக்குவது.",

    h_skills: "திறன்கள் & கருவிகள்", skills_sub: "மின்னணுவியல், மென்பொருள் மற்றும் தலைமைப் பண்புகளில் உள்ள திறன்கள்.",
    sk1_t: "தொழில்நுட்பத் திறன்கள்", sk2_t: "பொறியியல் கருவிகள்", sk3_t: "தலைமை & மென்திறன்கள்",
    ss1: "தலைமைப் பண்பு", ss2: "சிறந்த தகவல் தொடர்பு", ss3: "மேடைப்பேச்சு", ss4: "தொடர்பு வலைப்பின்னல்", ss5: "சுய கற்றல்", ss6: "குழு ஒருங்கிணைப்பு", ss7: "பிரச்சினைத் தீர்வு",

    h_edu: "கல்வி, விருதுகள் & பயிலரங்குகள்", sh_edu: "கல்வித் தகுதி",
    ed1_t: "பி.இ. மின்னணு மற்றும் தகவல் தொடர்புப் பொறியியல்", ed1_b: "பயில்கிறார்", ed1_p: "ரோகிணி பொறியியல் மற்றும் தொழில்நுட்பக் கல்லூரி",
    ed2_t: "மேல்நிலைக் கல்வி (HSC)", ed2_b: "பள்ளிப் படிப்பு", ed2_p: "அரசு மேல்நிலைப் பள்ளி, கொட்டாரம்",
    sh_lang: "மொழித் திறன்", lg1_t: "தமிழ்", lg1_l: "தாய்மொழி", lg2_t: "ஆங்கிலம்", lg2_l: "தொழில்முறை", lg3_t: "மலையாளம்", lg3_l: "பேசக்கூடியது",
    sh_awd: "விருதுகள் & பயிலரங்குகள்",
    aw1_t: "ECE பிராண்ட் அம்பாசிடர் விருது", aw1_p: "துறையின் சிறந்த பிரதிநிதித்துவம், தலைமைப் பண்பு மற்றும் மாணவர் பங்கேற்புக்காக வழங்கப்பட்டது.",
    ws1_t: "Python Full Stack Development with MongoDB", ws1_b: "5-நாள் பயிலரங்கு", ws1_p: "Python மற்றும் MongoDB தரவுத்தளத்துடன் முழுமையான வலைப் பயன்பாட்டுப் பயிற்சி.",
    ws2_t: "Data Structures using Java", ws2_b: "பயிலரங்கு", ws2_p: "Java மொழியில் தரவுக் கட்டமைப்புகள் மற்றும் வழிமுறைகள் குறித்த பயிற்சி.",

    ef_all: "அனைத்தும்", ef_work: "பணி அனுபவம் & பயிற்சிகள்", ef_lead: "மாணவர் & சமூகத் தலைமை",
    sh_work: "பணி அனுபவம் & பயிற்சிகள்",
    ex1_t: "மாநில ஒருங்கிணைப்பாளர்", ex1_d: "தலைமை", ex1_o: "இரத்த தானப் பிரிவு - NTK", ex1_p: "மாநில அளவிலான இரத்த தான விழிப்புணர்வு, கொடையாளர் ஒருங்கிணைப்பு மற்றும் சமூக சேவைப் பணிகளை வழிநடத்துதல்.",
    ex2_t: "விற்பனை மேலாளர் பயிற்சியாளர்", ex2_d: "60 நாட்கள்", ex2_o: "CHE Store", ex2_p: "60 நாள் பயிற்சியில் வாடிக்கையாளர் தொடர்பு, விற்பனை செயல்பாடுகள் மற்றும் மேலாண்மைப் பணிகளைக் கையாண்டார்.",
    ex3_t: "VLSI வடிவமைப்பு பயிற்சியாளர்", ex3_d: "15 நாட்கள்", ex3_o: "NSIC சென்னை", ex3_p: "டிஜிட்டல் சர்க்யூட் வடிவமைப்பு மற்றும் VLSI அடிப்படைகளில் நேரடிப் பயிற்சி பெற்றார்.",
    ex4_t: "இணையதள உருவாக்கப் பயிற்சியாளர்", ex4_d: "15 நாட்கள்", ex4_o: "NSIC சென்னை", ex4_p: "நவீன இணையதள வடிவமைப்பு மற்றும் வலைப் பயன்பாட்டு உருவாக்கத்தில் பயிற்சி பெற்றார்.",
    sh_lead: "மாணவர் & சமூகத் தலைமை",
    ld1_t: "மாணவர் தலைவர்", ld1_p: "ரோகிணி பொறியியல் மற்றும் தொழில்நுட்பக் கல்லூரியின் மாணவர் தலைவராகத் தேர்ந்தெடுக்கப்பட்டு, மாணவர் நலன் மற்றும் கல்லூரி நிகழ்வுகளை வழிநடத்துகிறார்.",
    ld2_t: "ECE துறை பொதுச் செயலாளர்", ld2_p: "மின்னணு மற்றும் தகவல் தொடர்புப் பொறியியல் துறையின் கருத்தரங்குகள் மற்றும் மாணவர் செயல்பாடுகளை ஒருங்கிணைக்கிறார்.",
    ld3_t: "தலைமை மாணவ ஒருங்கிணைப்பாளர்", ld3_b: "112 நிகழ்வுகள்", ld3_p: "112 கல்லூரி நிகழ்வுகள், தொழில்நுட்பக் கருத்தரங்குகள் மற்றும் விழாக்களைத் தலைமையேற்று நடத்தினார்.",
    ld4_t: "My Government வளாகத் தூதர்", ld4_b: "குடிமைப் பணி", ld4_p: "கல்லூரி வளாகத்தில் இளைஞர் விழிப்புணர்வு மற்றும் குடிமைப் பங்கேற்புப் பணிகளை முன்னெடுக்கிறார்.",

    pf_all: "அனைத்துத் திட்டங்கள்", pf_ai: "AI & IoT", pf_emb: "Embedded", pf_vlsi: "VLSI",
    pr1_b: "AI & IoT", pr1_t: "CropIQ (AgriSense AI)", pr1_p: "நிகழ்நேர சுற்றுச்சூழல் உணரிகள் மூலம் பயிர்களைக் கண்காணித்து விவசாயத்திற்கு உதவும் AI & IoT அமைப்பு.",
    pr2_b: "Embedded Systems", pr2_t: "ஸ்மார்ட் பூட்டு அமைப்பு (Smart Lock)", pr2_p: "மைக்ரோகண்ட்ரோலர் அடிப்படையிலான பாதுகாப்பான தானியங்கி பூட்டு மற்றும் அங்கீகார அமைப்பு.",
    pr3_b: "நடைபெற்றுக் கொண்டிருக்கிறது • VLSI", pr3_t: "ASIC ஸ்மார்ட் மின் அளவி", pr3_p: "துல்லியமான மின் நுகர்வுக் கண்காணிப்புக்காக வடிவமைக்கப்படும் பிரத்யேக ASIC மின் அளவி.",
    case_btn: "முழு விவரம் →",
    cs_prob: "நோக்கம் & சவால்", cs_arch: "தீர்வு & கட்டமைப்பு", cs_stack: "பயன்படுத்திய தொழில்நுட்பங்கள்",

    h_gallery: "படங்கள்", all: "அனைத்தும்", politics: "அரசியல்", anchoring: "நிகழ்ச்சித் தொகுப்பு", casual: "இயல்பான", traditional: "பாரம்பரியம்",
    h_contact: "தொடர்பு",
    pg_con_t: "தொடர்பு கொள்ள", pg_con_p: "ஒத்துழைப்பு, கல்லூரி நிகழ்வுகள், மேடைப் பேச்சு அழைப்புகள் அல்லது பொறியியல் திட்டங்களுக்குத் தொடர்பு கொள்ளவும்.",
    con_apps_h: "செயலிகள் வழியாகத் தொடர்பு", con_apps_p: "நீங்கள் விரும்பும் தளத்தைத் தேர்ந்தெடுக்கவும் அல்லது சுயவிவரத்தைப் பதிவிறக்கவும்.",
    app_li: "Pushparaj C • சுயவிவரம்", app_mail: "நேரடி மின்னஞ்சல்", app_pdf: "Pushparaj_C_Resume.pdf",
    copy_btn: "மின்னஞ்சலை நகலெடு", copied_btn: "நகலெடுக்கப்பட்டது! ✓",
    msg_h: "விரைவுச் செய்தி அனுப்ப", msg_p: "உங்கள் மின்னஞ்சல் செயலியில் தயாரிக்கப்பட்ட செய்தியைத் திறக்க கீழே நிரப்பவும்.",
    lbl_name: "உங்கள் பெயர்", lbl_topic: "தலைப்பு", opt_1: "ஒத்துழைப்பு", opt_2: "நிகழ்வு அழைப்பு", opt_3: "பொறியியல் திட்டம்", opt_4: "பொது விசாரணை",
    lbl_msg: "செய்தி", btn_send: "மின்னஞ்சல் செயலியில் திற →", home_msg_btn: "செய்தி அனுப்ப →"
  }
};

const CASES = {
  cropiq: {
    badge: { en: "AI & IoT • Smart Agriculture", ta: "AI & IoT • நவீன விவசாயம்" },
    title: { en: "CropIQ (AgriSense AI)", ta: "CropIQ (AgriSense AI)" },
    prob: {
      en: "Farmers often lack real-time visibility into soil moisture, temperature, and crop health, leading to inefficient irrigation and avoidable yield loss.",
      ta: "மண்ணின் ஈரப்பதம், வெப்பநிலை மற்றும் பயிர் ஆரோக்கியம் குறித்த நிகழ்நேரத் தகவல்கள் இல்லாததால் நீர் வீணாதல் மற்றும் விளைச்சல் இழப்பு ஏற்படுகிறது."
    },
    arch: {
      en: "Combines IoT environmental sensor nodes with AI-driven analysis to monitor field conditions continuously and generate actionable crop care insights.",
      ta: "IoT உணரிகள் மூலம் வயலின் சூழலைத் தொடர்ந்து கண்காணித்து, AI பகுப்பாய்வு வழியாக விவசாயிகளுக்குத் துல்லியமான ஆலோசனைகளை வழங்குகிறது."
    },
    stack: "IoT Sensors, Embedded Systems, AI Analytics, Smart Monitoring"
  },
  smartlock: {
    badge: { en: "Embedded Systems • Security", ta: "Embedded Systems • பாதுகாப்பு" },
    title: { en: "Smart Lock System", ta: "ஸ்மார்ட் பூட்டு அமைப்பு" },
    prob: {
      en: "Traditional mechanical locks lack automated access control and modern electronic authentication.",
      ta: "பாரம்பரிய பூட்டுகளில் தானியங்கி அணுகல் கட்டுப்பாடு மற்றும் நவீன மின்னணு அங்கீகார வசதிகள் இல்லை."
    },
    arch: {
      en: "Microcontroller-driven locking mechanism programmed in Embedded C / Arduino to validate access credentials and actuate secure lock relays.",
      ta: "Embedded C / Arduino மூலம் இயக்கப்படும் மைக்ரோகண்ட்ரோலர் அமைப்பு, அங்கீகாரத்தைச் சரிபார்த்து பாதுகாப்பாகப் பூட்டைத் திறந்து மூடுகிறது."
    },
    stack: "Arduino Programming, Embedded C, Microcontroller, Relay Control"
  },
  asic: {
    badge: { en: "Ongoing • VLSI / ASIC", ta: "நடைபெற்றுக் கொண்டிருக்கிறது • VLSI" },
    title: { en: "ASIC Smart Energy Meter", ta: "ASIC ஸ்மார்ட் மின் அளவி" },
    prob: {
      en: "Conventional energy meters struggle with compact, low-power, high-precision real-time load profiling at the silicon level.",
      ta: "வழக்கமான மின் அளவிகளில் குறைந்த மின் நுகர்வுடன் கூடிய துல்லியமான சிப்-நிலை மின் கண்காணிப்பு சவாலாக உள்ளது."
    },
    arch: {
      en: "Custom ASIC-based digital metering architecture designed and simulated using RTL workflows in Xilinx Vivado for accurate power computation.",
      ta: "Xilinx Vivado மூலம் RTL வடிவமைப்பு மற்றும் உருவகப்படுத்துதல் செய்யப்பட்டு உருவாக்கப்படும் பிரத்யேக ASIC மின் அளவி கட்டமைப்பு."
    },
    stack: "VLSI Design, ASIC Architecture, Xilinx Vivado, Digital Logic"
  }
};

const G = [
  ["podium", "politics", "Addressing a gathering", "கூட்டத்தில் உரை"],
  ["anchor", "anchoring", "Anchoring at a college fest", "கல்லூரி விழாவில் தொகுப்பு"],
  ["memento", "politics", "Meetup With Dad", "அப்பாவுடன் சந்திப்பு"],
  ["suv", "casual", "On the move", "பயணத்தில்"],
  ["respects", "politics", "Paying respects", "அஞ்சலி செலுத்தும் தருணம்"],
  ["desk", "politics", "At work in the office", "அலுவலக பணியில்"],
  ["car", "casual", "Between engagements", "நிகழ்வுகளுக்கு இடையே"],
  ["trad", "traditional", "In traditional attire", "பாரம்பரிய உடையில்"]
];

const IM = {
  podium: "politics.JPG",
  anchor: "anchoring.jpeg",
  memento: "politics appa.JPG",
  suv: "casual.JPG",
  respects: "politics vijay kanth.JPG",
  desk: "politics1",
  car: "casual1.JPG",
  trad: "traditional.jpg"
};

try {
  L = (navigator.language || "").startsWith("ta") ? "ta" : "en";
  const storedLang = localStorage.getItem("lang");
  if (storedLang) L = storedLang;
} catch (e) {}

const dlg = document.getElementById("dlg");
const dimg = document.getElementById("dimg");
const dcap = document.getElementById("dcap");
const closeBtn = document.getElementById("x");
const navEl = document.querySelector("nav");
const navToggle = document.getElementById("navToggle");
const pg = document.getElementById("pg");
const topBtn = document.getElementById("topBtn");

function render() {
  document.documentElement.lang = L;
  document.querySelectorAll("[data-t]").forEach(el => {
    if (T[L] && T[L][el.dataset.t]) {
      const val = T[L][el.dataset.t];
      if (val.includes("<")) el.innerHTML = val;
      else el.textContent = val;
    }
  });
  document.querySelectorAll(".lang button").forEach(b => {
    b.setAttribute("aria-pressed", b.dataset.l === L);
  });

  // Gallery Page
  const fl = document.getElementById("filters");
  if (fl) {
    fl.innerHTML = "";
    ["all", "politics", "anchoring", "casual", "traditional"].forEach(k => {
      const b = document.createElement("button");
      b.textContent = T[L][k];
      b.setAttribute("aria-pressed", k === F);
      b.onclick = () => { F = k; render(); };
      fl.appendChild(b);
    });
  }
  const g = document.getElementById("grid");
  if (g) {
    g.innerHTML = "";
    G.filter(item => F === "all" || item[1] === F).forEach(item => {
      const figure = document.createElement("figure");
      const captionText = item[L === "en" ? 2 : 3];
      const imgSrc = IM[item[0]] || "";
      figure.innerHTML = `<img loading="lazy" src="${imgSrc}" alt="${captionText}"><figcaption>${captionText}</figcaption>`;
      figure.onclick = () => {
        if (dimg) { dimg.src = imgSrc; dimg.alt = captionText; }
        if (dcap) dcap.textContent = captionText;
        if (dlg && dlg.showModal) dlg.showModal();
      };
      g.appendChild(figure);
    });
  }

  // Experience Page Filter
  const expFilters = document.getElementById("expFilters");
  if (expFilters) {
    expFilters.querySelectorAll("button").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.ef === EF);
      b.onclick = () => { EF = b.dataset.ef; render(); };
    });
    const colWork = document.getElementById("colWork");
    const colLead = document.getElementById("colLead");
    if (colWork) colWork.hidden = !(EF === "all" || EF === "work");
    if (colLead) colLead.hidden = !(EF === "all" || EF === "lead");
  }

  // Projects Page Filter
  const projFilters = document.getElementById("projFilters");
  if (projFilters) {
    projFilters.querySelectorAll("button").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.pf === PF);
      b.onclick = () => { PF = b.dataset.pf; render(); };
    });
    document.querySelectorAll(".p-card[data-cat]").forEach(card => {
      card.hidden = !(PF === "all" || card.dataset.cat === PF);
    });
  }
}

document.querySelectorAll(".lang button").forEach(b => {
  b.onclick = () => {
    L = b.dataset.l;
    try { localStorage.setItem("lang", L); } catch (e) {}
    render();
  };
});

if (closeBtn && dlg) closeBtn.onclick = () => dlg.close();
if (dlg) dlg.onclick = e => { if (e.target === dlg) dlg.close(); };

// Project Case Study Modal
const caseDlg = document.getElementById("caseDlg");
const caseClose = document.getElementById("caseClose");
if (caseDlg) {
  document.querySelectorAll(".case-btn[data-case]").forEach(btn => {
    btn.onclick = () => {
      const c = CASES[btn.dataset.case];
      if (!c) return;
      document.getElementById("csBadge").textContent = c.badge[L];
      document.getElementById("csTitle").textContent = c.title[L];
      document.getElementById("csProb").textContent = c.prob[L];
      document.getElementById("csArch").textContent = c.arch[L];
      document.getElementById("csStack").textContent = c.stack;
      if (caseDlg.showModal) caseDlg.showModal();
    };
  });
  if (caseClose) caseClose.onclick = () => caseDlg.close();
  caseDlg.onclick = e => { if (e.target === caseDlg) caseDlg.close(); };
}

const tr = document.querySelector(".track");
if (tr && tr.children.length === 5) {
  [...tr.children].forEach(n => tr.appendChild(n.cloneNode(true)));
}

if (navToggle && navEl) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", !isExpanded);
    navEl.classList.toggle("open");
  });
  navEl.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navEl.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

addEventListener("scroll", () => {
  if (pg) {
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    pg.style.transform = "scaleX(" + (maxScroll > 0 ? scrollY / maxScroll : 0) + ")";
  }
  if (topBtn) {
    topBtn.classList.toggle("show", scrollY > 360);
  }
}, { passive: true });

if (topBtn) topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

const copyEmailBtn = document.getElementById("copyEmail");
if (copyEmailBtn) {
  copyEmailBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText("pushparaj.gnl@gmail.com");
      copyEmailBtn.textContent = T[L].copied_btn;
      copyEmailBtn.classList.add("done");
      setTimeout(() => {
        copyEmailBtn.textContent = T[L].copy_btn;
        copyEmailBtn.classList.remove("done");
      }, 2000);
    } catch (e) {}
  };
}

const msgForm = document.getElementById("msgForm");
if (msgForm) {
  msgForm.onsubmit = e => {
    e.preventDefault();
    const name = document.getElementById("mName").value.trim();
    const topic = document.getElementById("mTopic").value;
    const body = document.getElementById("mBody").value.trim();
    const subject = encodeURIComponent(`[${topic}] Message from ${name}`);
    const mailBody = encodeURIComponent(`Hi Pushparaj,\n\n${body}\n\n– ${name}`);
    location.href = `mailto:pushparaj.gnl@gmail.com?subject=${subject}&body=${mailBody}`;
  };
}

render();

if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const n = document.getElementById("cnt");
  if (n) {
    let v = 0;
    const t = setInterval(() => {
      v += 4;
      n.textContent = Math.min(v, 120) + "+";
      if (v >= 120) clearInterval(t);
    }, 22);
  }
}

const rvs = document.querySelectorAll(".rv");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  rvs.forEach(el => io.observe(el));
} else {
  rvs.forEach(el => el.classList.add("in"));
}
