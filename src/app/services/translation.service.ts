import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLang = 'en';
  private languageChanged = new BehaviorSubject<string>('en');
  
  public languageChanged$ = this.languageChanged.asObservable();

  private translations: any = {
    en: {
      nav: {
        portfolio: 'Portfolio',
        home: 'Home',
        about: 'About',
        skills: 'Skills',
        experience: 'Experience',
        projects: 'Projects',
        contact: 'Contact'
      },
      home: {
        name: 'Ahmed Mamdouh Ibrahim',
        role: 'Frontend Developer',
        viewProjects: 'View Projects',
        contactMe: 'Contact Me',
        available: 'Available for work',
      },
      about: {
        title: 'About Me',
        description1: 'I\'m a passionate Frontend Developer specializing in Angular framework. Currently pursuing my Bachelor\'s degree in Computer Science at the Faculty of Computers and Artificial Intelligence, Benha University.',
        description2: 'I love building modern, responsive web applications with clean code and great user experiences. My journey in web development has equipped me with strong skills in Angular, TypeScript, and modern frontend technologies.',
        education: 'Education',
        university: 'Benha University',
        degree: 'Bachelor of Computer Science',
        faculty: 'Faculty of Computers and Artificial Intelligence',
        graduationYear: 'Expected Graduation: 2027',
        currentYear: 'Current Year: 3rd Year',
        yearsExperience: 'Years Experience',
        projectsDone: 'Projects Done',
        happyClients: 'Happy Clients',
        commitment: 'Commitment',
        frontendDev: 'Frontend Development',
        frontendDevDesc: 'Angular, TypeScript, HTML/CSS',
        uiuxDesign: 'UI/UX Design',
        uiuxDesignDesc: 'Responsive & Modern Interfaces',
        problemSolving: 'Problem Solving',
        problemSolvingDesc: 'Creative & Efficient Solutions'
      },
      skills: {
        title: 'Skills & Expertise',
        languages: 'Languages',
        frameworks: 'Frameworks & Libraries',
        tools: 'Tools & Technologies',
        uiStyling: 'UI & Styling',
        angularExpertise: 'Angular Expertise'
      },
      experience: {
        title: 'Experience',
        role1: 'Front-End Developer',
        role2: 'Technical Contributor',
        duration: '09/2025 – 02/2026',
        achievement: 'Top Contributor',
        responsibilities: 'Key Responsibilities',
        resp1: 'Developed responsive web applications using Angular',
        resp2: 'Collaborated with team members on technical projects',
        resp3: 'Participated in code reviews and technical discussions',
        resp4: 'Contributed to community events and workshops',
        training: 'Training',
        routeTitle: 'Frontend Angular Training',
        routeOrg: 'Route Academy',
        routeDuration: 'Jul 2025 – Feb 2026',
        routeType: 'Professional Training',
        routeDesc: 'Completed an intensive Frontend Development training program specializing in Angular framework, covering modern web development practices and real-world project implementation.',
        routeResp1: 'Built real-world Angular applications from scratch.',
        routeResp2: 'Learned component-based architecture and Angular best practices.',
        routeResp3: 'Worked with RxJS, HTTP Client, and Angular routing.',
        routeResp4: 'Implemented authentication, guards, and lazy loading.'
      },
      projects: {
        title: 'Featured Projects',
        subtitle: 'Showcasing my best work',
        viewDemo: 'View Live Demo',
        ecommerce: {
          title: 'E-Commerce Platform',
          description: 'Full-featured online shopping platform with cart, checkout, and product management',
          point1: 'Complete e-commerce web application with full functionality.',
          point2: 'User authentication and authorization system.',
          point3: 'REST APIs integration using Angular HTTP Client.',
          point4: 'Dynamic product listing, filtering, shopping cart & checkout.',
          point5: 'Modular component architecture with responsive UI.'
        },
        weather: {
          title: 'Weather Forecast App',
          description: 'Real-time weather application with location-based forecasts and interactive UI',
          point1: 'Real-time weather data based on location or city search.',
          point2: 'Weather API integration for temperature, humidity, wind speed.',
          point3: 'Dynamic UI updates using reactive programming.',
          point4: 'Clean responsive interface with Bootstrap CSS.'
        },
        recipes: {
          title: 'Global Recipes Platform',
          description: 'Recipe discovery platform with search, filters, and detailed cooking instructions',
          point1: 'Explore international recipes from different countries.',
          point2: 'Food API integration for ingredients and cooking instructions.',
          point3: 'Search and category filtering for better UX.',
          point4: 'Dynamic UI components with responsive design.'
        },
        gaming: {
          title: 'Gaming Portal',
          description: 'Interactive gaming website with game listings, reviews, and user ratings',
          point1: 'Dynamic gaming website for action and multi-category games.',
          point2: 'Games API integration for details, ratings, and descriptions.',
          point3: 'Genre filtering (Action, RPG, Strategy, etc.).',
          point4: 'External redirection to official game websites.'
        }
      },
      footer: {
        portfolio: 'Portfolio',
        description: 'Building amazing digital experiences with modern technologies. Let\'s create something extraordinary together.',
        quickLinks: 'Quick Links',
        contactInfo: 'Contact Info',
        email: 'Email',
        phone: 'Phone',
        location: 'Location',
        locationValue: 'Cairo, Egypt',
        getInTouch: 'Get In Touch',
        getInTouchSubtitle: 'Have a project in mind? Let\'s work together!',
        yourName: 'Your Name',
        yourEmail: 'Your Email',
        subject: 'Subject',
        message: 'Message',
        sendMessage: 'Send Message',
        namePlaceholder: 'John Doe',
        emailPlaceholder: 'john@example.com',
        subjectPlaceholder: 'Project Inquiry',
        messagePlaceholder: 'Tell me about your project...',
        copyright: 'Ahmed Mamdouh Ibrahim. All rights reserved.',
        privacyPolicy: 'Privacy Policy',
        termsOfService: 'Terms of Service'
      }
    },
    ar: {
      nav: {
        portfolio: 'معرض الأعمال',
        home: 'الرئيسية',
        about: 'نبذة عني',
        skills: 'المهارات',
        experience: 'الخبرات',
        projects: 'المشاريع',
        contact: 'تواصل معي'
      },
      home: {
        name: 'أحمد ممدوح إبراهيم',
        role: 'مطور واجهات أمامية',
        viewProjects: 'عرض المشاريع',
        contactMe: 'تواصل معي',
        scrollDown: 'تمرير لأسفل',
        available: 'متاح للعمل',
      },
      about: {
        title: 'نبذة عني',
        description1: 'أنا مطور واجهات أمامية متحمس متخصص في إطار عمل Angular. أدرس حاليًا درجة البكالوريوس في علوم الحاسب بكلية الحاسبات والذكاء الاصطناعي، جامعة بنها.',
        description2: 'أحب بناء تطبيقات ويب حديثة ومتجاوبة بكود نظيف وتجارب مستخدم رائعة. رحلتي في تطوير الويب زودتني بمهارات قوية في Angular وTypeScript وتقنيات الواجهات الأمامية الحديثة.',
        education: 'التعليم',
        university: 'جامعة بنها',
        degree: 'بكالوريوس علوم الحاسب',
        faculty: 'كلية الحاسبات والذكاء الاصطناعي',
        graduationYear: 'التخرج المتوقع: 2027',
        currentYear: 'السنة الحالية: السنة الثالثة',
        yearsExperience: 'سنوات الخبرة',
        projectsDone: 'المشاريع المنجزة',
        happyClients: 'العملاء السعداء',
        commitment: 'الالتزام',
        frontendDev: 'تطوير الواجهات الأمامية',
        frontendDevDesc: 'Angular، TypeScript، HTML/CSS',
        uiuxDesign: 'تصميم UI/UX',
        uiuxDesignDesc: 'واجهات متجاوبة وحديثة',
        problemSolving: 'حل المشكلات',
        problemSolvingDesc: 'حلول إبداعية وفعالة'
      },
      skills: {
        title: 'المهارات والخبرات',
        languages: 'لغات البرمجة',
        frameworks: 'الأطر والمكتبات',
        tools: 'الأدوات والتقنيات',
        uiStyling: 'التصميم والواجهات',
        angularExpertise: 'خبرات Angular'
      },
      experience: {
        title: 'الخبرات',
        role1: 'مطور واجهات أمامية',
        role2: 'مساهم تقني',
        duration: '09/2025 – 02/2026',
        achievement: 'أفضل مساهم',
        responsibilities: 'المسؤوليات الرئيسية',
        resp1: 'تطوير تطبيقات ويب متجاوبة باستخدام Angular',
        resp2: 'التعاون مع أعضاء الفريق في المشاريع التقنية',
        resp3: 'المشاركة في مراجعات الكود والنقاشات التقنية',
        resp4: 'المساهمة في الفعاليات وورش العمل المجتمعية',
        training: 'تدريب',
        routeTitle: 'تدريب فرونت إند Angular',
        routeOrg: 'Route Academy',
        routeDuration: 'يوليو 2025 – فبراير 2026',
        routeType: 'تدريب احترافي',
        routeDesc: 'أتممت برنامج تدريبي مكثف في تطوير الواجهات الأمامية متخصص في إطار عمل Angular، يغطي ممارسات تطوير الويب الحديثة وتنفيذ مشاريع حقيقية.',
        routeResp1: 'بناء تطبيقات Angular حقيقية من الصفر.',
        routeResp2: 'تعلم البنية القائمة على المكونات وأفضل ممارسات Angular.',
        routeResp3: 'العمل مع RxJS وHTTP Client وتوجيه Angular.',
        routeResp4: 'تطبيق المصادقة والحراس والتحميل الكسول.'
      },
      projects: {
        title: 'المشاريع المميزة',
        subtitle: 'عرض أفضل أعمالي',
        viewDemo: 'عرض المشروع',
        ecommerce: {
          title: 'منصة تجارة إلكترونية',
          description: 'منصة تسوق إلكتروني متكاملة مع سلة التسوق والدفع وإدارة المنتجات',
          point1: 'تطبيق ويب متكامل للتجارة الإلكترونية بجميع الوظائف.',
          point2: 'نظام مصادقة وتفويض المستخدمين.',
          point3: 'تكامل REST APIs باستخدام Angular HTTP Client.',
          point4: 'قوائم منتجات ديناميكية، فلترة، سلة تسوق ودفع.',
          point5: 'بنية مكونات معيارية مع واجهة مستخدم متجاوبة.'
        },
        weather: {
          title: 'تطبيق توقعات الطقس',
          description: 'تطبيق طقس في الوقت الفعلي مع توقعات حسب الموقع وواجهة تفاعلية',
          point1: 'بيانات طقس في الوقت الفعلي بناءً على الموقع أو البحث عن المدينة.',
          point2: 'تكامل Weather API لدرجة الحرارة والرطوبة وسرعة الرياح.',
          point3: 'تحديثات واجهة المستخدم الديناميكية باستخدام البرمجة التفاعلية.',
          point4: 'واجهة متجاوبة ونظيفة مع Bootstrap CSS.'
        },
        recipes: {
          title: 'منصة الوصفات العالمية',
          description: 'منصة لاكتشاف الوصفات مع البحث والفلاتر وتعليمات الطهي التفصيلية',
          point1: 'استكشاف وصفات عالمية من مختلف البلدان.',
          point2: 'تكامل Food API للمكونات وتعليمات الطهي.',
          point3: 'البحث والفلترة حسب الفئة لتجربة مستخدم أفضل.',
          point4: 'مكونات واجهة مستخدم ديناميكية مع تصميم متجاوب.'
        },
        gaming: {
          title: 'بوابة الألعاب',
          description: 'موقع ألعاب تفاعلي مع قوائم الألعاب والمراجعات وتقييمات المستخدمين',
          point1: 'موقع ألعاب ديناميكي للألعاب الحركية ومتعددة الفئات.',
          point2: 'تكامل Games API للتفاصيل والتقييمات والأوصاف.',
          point3: 'فلترة حسب النوع (أكشن، RPG، استراتيجية، إلخ).',
          point4: 'إعادة توجيه خارجية لمواقع الألعاب الرسمية.'
        }
      },
      footer: {
        portfolio: 'معرض الأعمال',
        description: 'بناء تجارب رقمية مذهلة بتقنيات حديثة. لنصنع شيئًا استثنائيًا معًا.',
        quickLinks: 'روابط سريعة',
        contactInfo: 'معلومات التواصل',
        email: 'البريد الإلكتروني',
        phone: 'الهاتف',
        location: 'الموقع',
        locationValue: 'القاهرة، مصر',
        getInTouch: 'تواصل معي',
        getInTouchSubtitle: 'لديك مشروع في ذهنك؟ لنعمل معًا!',
        yourName: 'اسمك',
        yourEmail: 'بريدك الإلكتروني',
        subject: 'الموضوع',
        message: 'الرسالة',
        sendMessage: 'إرسال الرسالة',
        namePlaceholder: 'أحمد محمد',
        emailPlaceholder: 'ahmed@example.com',
        subjectPlaceholder: 'استفسار عن مشروع',
        messagePlaceholder: 'أخبرني عن مشروعك...',
        copyright: 'أحمد ممدوح إبراهيم. جميع الحقوق محفوظة.',
        privacyPolicy: 'سياسة الخصوصية',
        termsOfService: 'شروط الخدمة'
      }
    }
  };

  constructor() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const savedLang = localStorage.getItem('language');
      if (savedLang) {
        this.currentLang = savedLang;
      }
    }
  }

  setLanguage(lang: string) {
    this.currentLang = lang;
    this.languageChanged.next(lang);
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.setItem('language', lang);
    }
  }

  getCurrentLanguage(): string {
    return this.currentLang;
  }

  translate(key: string): string {
    const keys = key.split('.');
    let value = this.translations[this.currentLang];
    
    for (const k of keys) {
      if (value && value[k]) {
        value = value[k];
      } else {
        return key;
      }
    }
    
    return value;
  }

  get(section: string): any {
    return (this.translations as any)[this.currentLang]?.[section] ?? {};
  }
}
