// Services Data
import Web from "../assets/images/Services/Web.png";
import Mobile from "../assets/images/Services/Mobile.png";
import UIUX from "../assets/images/Services/Design.png";
import BuildWebsite from "../assets/images/hero/BuildWebsite.png";
import SoftwareFeatures from "../assets/images/Services/SoftwareFeatures.png";
import { nicheServices } from "./nicheServicesData";
import { servicePageSeo } from "./servicePageSeo";
import { isRetiredBlogSlug } from "./retiredBlogSlugs";

const coreServices = [
  {
    id: "software-development",
    title: "Software Development",
    slug: "software-development",
    description: "As the premier software company, we empower your growth and innovation with a future-forward vision for software development. We focus on your long-term goals, ensuring you are equipped to thrive in this competitive environment.",
    shortDescription: "Future-ready software solutions that combine advanced technologies and industry experience.",
    imageUrl: Web,
    featuresImage: SoftwareFeatures,
    icon: "💻",
    bannerTitle: "Our Software Development Services",
    bannerDescription: "We provide software development services that combine advanced technologies and industry experience, ensuring you receive a tailored, future-ready software solution.",
    services: [
      {
        title: "Software Development Consulting",
        description: "Our experienced developers are ready to optimize your workflows, and deliver high-quality software solutions for your business. Unlike others who only aim to sell their products, we focus on your needs."
      },
      {
        title: "Custom Software Development",
        description: "We provide software development services that combine advanced technologies and industry experience, ensuring you receive a tailored, future-ready software solution."
      },
      {
        title: "Enterprise Software Development",
        description: "Enterprise software development solves complexity, security, and integration challenges for large organizations, addressing needs across multiple departments and users."
      },
      {
        title: "AI Software Development",
        description: "To enhance efficiency, accuracy, and innovation, we must adopt AI software development. This fusion of human creativity and AI delivers the best outcome with a future-forward vision."
      },
      {
        title: "Custom CRM Development",
        description: "Every business faces unique complexities. We offer custom CRM solutions, with tailored functionality, to help you overcome these challenges and boost your sales."
      },
      {
        title: "API Development",
        description: "API development is the process of designing, developing, testing, and maintaining APIs, which helps enable faster development, scalability, and new revenue streams in these modern businesses."
      }
    ],
    process: [
      {
        step: 1,
        title: "Planning & Analysis",
        description: "The initial phase of our process involves a thorough consultation with stakeholders to understand your business objectives and requirements. This enables us to accurately define the project scope before planning a tailored solution."
      },
      {
        step: 2,
        title: "UI UX / Architecture Design",
        description: "UI and UX design are crucial for a better user experience. While UI focuses on the visual design and layout of the software, UX is about the user's feeling and overall journey. Our goal is to make the product intuitive, efficient, and enjoyable."
      },
      {
        step: 3,
        title: "Agile Development",
        description: "Agile development is a smarter approach to building software, offering flexibility, continuous improvement, and close collaboration. It is crucial for continuous development, adapting to changes, and enhancing customer collaboration."
      },
      {
        step: 4,
        title: "Validation and Verification/ Testing",
        description: "As one of our most important steps for ensuring a high-quality product, we focus on both verification and validation. Verification helps us catch bugs and errors, while validation ensures the product fulfils customer needs."
      },
      {
        step: 5,
        title: "Software Development",
        description: "As the final step in software development, our expert developers create high-quality and innovative software tailored to the modern world. After researching every aspect of your business, our experts use their deep understanding of programming languages and frameworks to boost your business with their experience."
      }
    ],
    technologies: [
      {
        title: "Artificial Intelligence",
        description: "To improve efficiency and innovation, our developers use AI's subfields like machine learning to create future-ready solutions."
      },
      {
        title: "Data Analytics",
        description: "By collecting and analyzing your data, we gain insights that lead to key benefits, including better decision-making, reduced costs."
      },
      {
        title: "Cloud",
        description: "We provide the best cloud services, including IaaS, PaaS, and SaaS, and enhanced security for your innovative ideas."
      },
      {
        title: "Blockchain Software",
        description: "As a blockchain developer, we provide custom software solutions to enhance business security, trust, efficiency, and automation."
      }
    ],
    methodologies: [
      {
        title: "Agile Development Methodology",
        description: "Agile development boosts flexibility, speed, and quality by allowing teams to continuously develop and release new features quickly."
      },
      {
        title: "Waterfall Development Methodology",
        description: "The Waterfall model is a traditional approach best for projects with well-defined requirements, using our expert developers for a successful outcome."
      },
      {
        title: "Scrum Development",
        description: "Scrum's pillars of transparency, inspection, and adaptation provide faster delivery, adaptability, and enhanced customer satisfaction."
      },
      {
        title: "DevOps Services",
        description: "DevOps is a modern method that removes software development problems, increasing speed, collaboration, and quality."
      }
    ],
    industries: [
      {
        title: "Fintech Software Development",
        description: "With over 8 years of experience in the field, our expertise is a valuable asset for your organization. We develop fintech software that is secure, scalable, compliant, and user-friendly. By leveraging APIs, cloud computing, AI, and machine learning, we deliver customized features and ensure a superior outcome, following a clear development process from research to deployment."
      },
      {
        title: "HealthCare Software Development Services",
        description: "Our healthcare software is designed for patients, doctors, staff, and hospitals. We create solutions that are secure, compliant, and intuitive, ensuring they are easy for all users to adopt. By keeping regulatory requirements in mind, we offer a full range of healthcare software, from Electronic Health Records and telemedicine platforms to remote patient monitoring and hospital management systems. Our development process prioritizes compliance, security, interoperability, and scalability."
      },
      {
        title: "Logistic Software Development Services",
        description: "We develop software designed to be the digital backbone of your business, enabling you to transition to modern management strategies. Our solutions streamline warehouse, transportation, fleet, and order management by leveraging technologies such as the Internet of Things, artificial intelligence, cloud computing, GPS, and data analytics. This helps your organization grow and thrive in a competitive environment by making it more efficient, responsive, and competitive."
      },
      {
        title: "Education",
        description: "EdTech is a rapidly growing industry, projected to reach $348 billion, driven by the demand for online learning and upskilling. By leveraging technologies like AI, AR/VR, and gamification, digital education platforms are essential for staying competitive, offering flexible, and engaging learning experiences to meet modern demands."
      },
      {
        title: "Ecommerce and Retail software Services",
        description: "Our goal is to streamline sales and provide valuable market insights while ensuring a secure and user-friendly experience. We develop a comprehensive suite of solutions to modernize your business and help you remain competitive."
      },
      {
        title: "Travel and hospitalization software Services",
        description: "We create digital solutions for the travel and hospitality industries. We develop various types of software, including booking platforms, property management systems, tour and activity management, CRM, and restaurant management, to make tasks faster, easier, and more innovative. We use technologies like cloud computing, APIs, artificial intelligence, machine learning, and data analytics to help your organization become more innovative and future-focused."
      },
      {
        title: "Real estate software development",
        description: "In the modern world, the real estate industry is going digital to upgrade businesses, increase sales, and enhance transparency and brand awareness. We, as a top software development company, give you the best features you need for all users including customers, owners, government agencies, and staff. Our solutions include virtual/augmented reality, digital documents, marketing automation, and data analytics. Before starting, we research technologies, trends, and costs to ensure the best results."
      }
    ],
    costFactors: [
      {
        title: "UI UX Design",
        description: "When developing custom software, it is vital to consider factors like scope, complexity, research, and platform requirements to ensure the UI/UX design enhances customer and is a perfect fit for your industry."
      },
      {
        title: "Tech Stack of Software",
        description: "A tech stack is a set of technologies. The decision to choose one is a technical one, made after considering factors like developer availability, tools, licensing fees, and future-proofing."
      },
      {
        title: "Size of Project Development",
        description: "We understand that the size of an organization matters a great deal in software development. We determine the cost of a project by carefully considering its size, features, timeline, and the team needed to ensure a successful outcome."
      },
      {
        title: "Development Team Type",
        description: "The type of development team is a key cost factor to consider in software development. Different team types, such as in-house, professional developers, and freelancers, each have their own cost structures and unique qualities."
      }
    ],
    features: [
      "Custom Software Solutions",
      "Enterprise Software Development",
      "AI-Powered Applications",
      "API Development & Integration",
      "Cloud-Based Solutions",
      "Blockchain Development",
      "Data Analytics Integration",
      "Scalable Architecture"
    ],
    pricing: {
      basic: 100000,
      standard: 250000,
      premium: 500000
    },
    technologiesList: ["React", "Node.js", "Python", "Java", "AWS", "Docker", "Kubernetes", "MongoDB", "PostgreSQL"]
  },
  {
    id: "web-development",
    title: "Website Development",
    slug: "website-development",
    description: "As a leading website development company, we create stunning, responsive, and high-performance websites that drive business growth. From simple landing pages to complex web applications, we deliver solutions that work and scale with your business.",
    shortDescription: "Custom websites and web applications built with modern technologies.",
    imageUrl: Web,
    icon: "🌐",
    bannerTitle: "Our Website Development Services",
    bannerDescription: "We provide comprehensive website development services that combine cutting-edge technologies, responsive design, and industry best practices to create websites that engage users and drive conversions.",
    services: [
      {
        title: "Custom Website Development",
        description: "We build custom websites tailored to your business needs, ensuring unique design, optimal performance, and seamless user experience that sets you apart from competitors."
      },
      {
        title: "E-commerce Website Development",
        description: "Create powerful online stores with secure payment gateways, inventory management, and shopping cart functionality to boost your online sales and revenue."
      },
      {
        title: "Responsive Web Design",
        description: "We develop websites that adapt perfectly to all devices - desktop, tablet, and mobile - ensuring your audience has an optimal experience regardless of their device."
      },
      {
        title: "CMS Development",
        description: "Build content management systems that allow you to easily update and manage your website content without technical knowledge, giving you full control."
      },
      {
        title: "Progressive Web Apps (PWA)",
        description: "Transform your website into a Progressive Web App that offers app-like experiences with offline functionality, push notifications, and fast loading times."
      },
      {
        title: "Website Maintenance & Support",
        description: "We provide ongoing website maintenance, security updates, performance optimization, and technical support to keep your website running smoothly and securely."
      }
    ],
    process: [
      {
        step: 1,
        title: "Discovery & Planning",
        description: "We conduct thorough research to understand your business goals, target audience, and requirements. This phase involves stakeholder interviews, competitor analysis, and defining project scope to create a strategic roadmap for your website."
      },
      {
        step: 2,
        title: "Design & Prototyping",
        description: "Our designers create wireframes and high-fidelity mockups that align with your brand identity. We focus on user experience, visual hierarchy, and conversion optimization to design websites that engage and convert visitors."
      },
      {
        step: 3,
        title: "Development",
        description: "Our expert developers build your website using modern technologies and best practices. We ensure clean code, fast loading times, SEO optimization, and cross-browser compatibility for a flawless user experience."
      },
      {
        step: 4,
        title: "Testing & Quality Assurance",
        description: "We conduct comprehensive testing including functionality testing, cross-browser testing, mobile responsiveness testing, performance testing, and security audits to ensure your website meets the highest quality standards."
      },
      {
        step: 5,
        title: "Launch & Optimization",
        description: "We deploy your website to production with proper configuration, monitor performance, and continuously optimize based on analytics data to ensure maximum performance and user engagement."
      }
    ],
    technologies: [
      {
        title: "Frontend Frameworks",
        description: "We use modern frontend frameworks like React, Vue.js, and Next.js to build interactive, fast, and scalable user interfaces that provide exceptional user experiences."
      },
      {
        title: "Backend Technologies",
        description: "Our backend development leverages Node.js, Python, PHP, and other robust technologies to create secure, scalable, and high-performance server-side solutions."
      },
      {
        title: "Content Management Systems",
        description: "We develop custom CMS solutions and work with platforms like WordPress, Drupal, and headless CMS to give you full control over your website content."
      },
      {
        title: "Cloud & Hosting",
        description: "We deploy websites on reliable cloud platforms like AWS, Azure, and Google Cloud, ensuring high availability, scalability, and optimal performance for your users."
      }
    ],
    methodologies: [
      {
        title: "Agile Website Development",
        description: "We follow agile methodologies for iterative development, allowing for flexibility, continuous feedback, and faster delivery of high-quality websites."
      },
      {
        title: "Mobile-First Approach",
        description: "We design and develop websites with a mobile-first approach, ensuring optimal performance and user experience on mobile devices, which is crucial in today's digital landscape."
      },
      {
        title: "SEO-Focused Development",
        description: "Our development process incorporates SEO best practices from the ground up, ensuring your website is optimized for search engines and ranks well in search results."
      },
      {
        title: "Performance Optimization",
        description: "We prioritize website performance, implementing techniques like code minification, image optimization, lazy loading, and CDN integration to ensure fast loading times."
      }
    ],
    industries: [
      {
        title: "E-commerce Website Development",
        description: "We develop powerful e-commerce websites with features like product catalogs, shopping carts, payment gateways, order management, and inventory tracking. Our solutions help online retailers increase sales and provide seamless shopping experiences."
      },
      {
        title: "Corporate Website Development",
        description: "We create professional corporate websites that effectively represent your brand, showcase your services, and generate leads. Our corporate websites are designed to build trust and credibility with your target audience."
      },
      {
        title: "Healthcare Website Development",
        description: "We develop healthcare websites with features like appointment booking, patient portals, doctor directories, and HIPAA-compliant forms. Our healthcare websites prioritize patient privacy and provide easy access to medical information."
      },
      {
        title: "Education Website Development",
        description: "We build educational websites with learning management systems, course catalogs, student portals, and online registration. Our education websites facilitate learning and engagement for students and educators."
      },
      {
        title: "Real Estate Website Development",
        description: "We develop real estate websites with property listings, virtual tours, mortgage calculators, and agent profiles. Our real estate websites help property companies showcase listings and connect with potential buyers."
      },
      {
        title: "Restaurant Website Development",
        description: "We create restaurant websites with online menus, reservation systems, order tracking, and delivery integration. Our restaurant websites help food businesses attract customers and streamline operations."
      }
    ],
    costFactors: [
      {
        title: "Website Complexity",
        description: "The complexity of your website, including the number of pages, features, and functionality, significantly impacts development costs. Simple websites cost less, while complex web applications require more investment."
      },
      {
        title: "Design Requirements",
        description: "Custom design work, unique layouts, animations, and interactive elements affect the overall cost. Premium designs with extensive customization require more time and resources."
      },
      {
        title: "Technology Stack",
        description: "The choice of technologies, frameworks, and third-party integrations influences costs. Custom solutions and premium tools may require additional licensing fees and development time."
      },
      {
        title: "Ongoing Maintenance",
        description: "Website maintenance, updates, security patches, and hosting costs are ongoing expenses to consider. Regular maintenance ensures your website remains secure, up-to-date, and performs optimally."
      }
    ],
    features: [
      "Responsive Design",
      "SEO Optimized",
      "Fast Loading",
      "Cross-browser Compatible",
      "CMS Integration",
      "E-commerce Solutions",
      "API Integration",
      "Maintenance & Support"
    ],
    pricing: {
      basic: 15000,
      standard: 35000,
      premium: 75000
    },
    technologiesList: ["React", "Next.js", "Node.js", "MongoDB", "WordPress"]
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    slug: "mobile-app-development",
    description: "As a premier mobile app development company, we create native and cross-platform mobile applications that provide exceptional user experiences. We build iOS and Android apps that engage users, drive business results, and help you stay ahead in the mobile-first digital landscape.",
    shortDescription: "iOS and Android mobile applications for your business.",
    imageUrl: Mobile,
    icon: "📱",
    bannerTitle: "Our Mobile App Development Services",
    bannerDescription: "We provide comprehensive mobile app development services that combine cutting-edge technologies, intuitive design, and industry expertise to create apps that users love and businesses benefit from.",
    services: [
      {
        title: "Native iOS App Development",
        description: "We develop high-performance iOS applications using Swift and Objective-C, ensuring optimal performance, native user experience, and full access to iOS features and capabilities."
      },
      {
        title: "Native Android App Development",
        description: "We build robust Android applications using Kotlin and Java, creating apps that leverage Android's capabilities and provide seamless experiences across different Android devices."
      },
      {
        title: "Cross-Platform App Development",
        description: "We develop cross-platform mobile apps using React Native and Flutter, allowing you to reach both iOS and Android users with a single codebase, reducing development time and costs."
      },
      {
        title: "Hybrid App Development",
        description: "We create hybrid mobile applications using web technologies wrapped in native containers, providing a cost-effective solution for businesses looking to enter the mobile market quickly."
      },
      {
        title: "App Store Optimization",
        description: "We optimize your mobile app for app store visibility, improving rankings, increasing downloads, and ensuring your app reaches the right audience through strategic ASO techniques."
      },
      {
        title: "App Maintenance & Support",
        description: "We provide ongoing app maintenance, updates, bug fixes, and technical support to ensure your mobile app remains functional, secure, and up-to-date with the latest OS versions."
      }
    ],
    process: [
      {
        step: 1,
        title: "Requirements Analysis & Strategy",
        description: "We analyze your business goals, target audience, and market requirements to define app features, functionality, and technical specifications. This phase includes market research, competitor analysis, and creating a comprehensive app development strategy."
      },
      {
        step: 2,
        title: "UI/UX Design",
        description: "Our designers create intuitive and engaging user interfaces that follow platform-specific design guidelines. We focus on user experience, visual appeal, and usability to design apps that users love to interact with."
      },
      {
        step: 3,
        title: "Development & Coding",
        description: "Our expert developers build your mobile app using best practices and modern technologies. We ensure clean code, optimal performance, security, and scalability while implementing all planned features and functionality."
      },
      {
        step: 4,
        title: "Testing & Quality Assurance",
        description: "We conduct comprehensive testing including functional testing, usability testing, performance testing, security testing, and device compatibility testing to ensure your app works flawlessly across different devices and scenarios."
      },
      {
        step: 5,
        title: "Deployment & Launch",
        description: "We help you publish your app to the App Store and Google Play Store, handling all submission requirements, app store optimization, and launch strategies to maximize your app's visibility and downloads."
      }
    ],
    technologies: [
      {
        title: "Native Development",
        description: "We use Swift and Kotlin for native iOS and Android development, ensuring optimal performance, native user experience, and full access to platform-specific features and APIs."
      },
      {
        title: "Cross-Platform Frameworks",
        description: "We leverage React Native and Flutter for cross-platform development, allowing us to build apps for both iOS and Android with a single codebase, reducing time and costs."
      },
      {
        title: "Backend Integration",
        description: "We integrate mobile apps with robust backend systems, APIs, and cloud services to enable features like user authentication, data synchronization, push notifications, and real-time updates."
      },
      {
        title: "Cloud Services",
        description: "We utilize cloud services like Firebase, AWS, and Azure for features such as cloud storage, analytics, authentication, and serverless functions to enhance app capabilities."
      }
    ],
    methodologies: [
      {
        title: "Agile Mobile Development",
        description: "We follow agile methodologies for iterative mobile app development, allowing for flexibility, continuous feedback, and faster delivery of high-quality mobile applications."
      },
      {
        title: "MVP Development",
        description: "We help you launch with a Minimum Viable Product (MVP) to test your app concept, gather user feedback, and iterate quickly before investing in full-scale development."
      },
      {
        title: "Continuous Integration",
        description: "We implement CI/CD pipelines for automated testing and deployment, ensuring faster release cycles and maintaining code quality throughout the development process."
      },
      {
        title: "User-Centered Design",
        description: "We prioritize user experience and usability, conducting user research, creating personas, and testing with real users to ensure your app meets user needs and expectations."
      }
    ],
    industries: [
      {
        title: "Healthcare Mobile Apps",
        description: "We develop healthcare mobile apps with features like telemedicine, appointment booking, patient records, medication reminders, and health tracking. Our healthcare apps prioritize patient privacy and HIPAA compliance."
      },
      {
        title: "E-commerce Mobile Apps",
        description: "We build e-commerce mobile apps with product catalogs, shopping carts, secure payments, order tracking, and personalized recommendations to help businesses increase mobile sales and customer engagement."
      },
      {
        title: "Fintech Mobile Apps",
        description: "We develop secure fintech mobile apps for banking, payments, investment, and financial management. Our fintech apps include features like biometric authentication, transaction history, and financial analytics."
      },
      {
        title: "Food & Restaurant Apps",
        description: "We create food delivery and restaurant apps with features like menu browsing, online ordering, table reservations, order tracking, and loyalty programs to enhance customer experience and increase revenue."
      },
      {
        title: "Fitness & Wellness Apps",
        description: "We develop fitness and wellness apps with workout tracking, nutrition logging, progress monitoring, and social features to help users achieve their health and fitness goals."
      },
      {
        title: "Education Mobile Apps",
        description: "We build educational mobile apps with learning modules, quizzes, progress tracking, and interactive content to facilitate learning and engagement for students of all ages."
      }
    ],
    costFactors: [
      {
        title: "App Platform & Type",
        description: "The choice between native iOS, native Android, or cross-platform development affects costs. Native apps typically cost more but offer better performance, while cross-platform apps are more cost-effective."
      },
      {
        title: "App Complexity & Features",
        description: "The complexity of your app, number of features, integrations, and custom functionality significantly impact development costs. Simple apps cost less, while complex apps with advanced features require more investment."
      },
      {
        title: "Design Requirements",
        description: "Custom UI/UX design, animations, and interactive elements affect costs. Premium designs with extensive customization and unique user experiences require more design time and resources."
      },
      {
        title: "Maintenance & Updates",
        description: "Ongoing app maintenance, updates for new OS versions, bug fixes, and feature additions are ongoing costs. Regular maintenance ensures your app remains functional and compatible with the latest devices and OS versions."
      }
    ],
    features: [
      "iOS & Android Apps",
      "Cross-platform Development",
      "App Store Optimization",
      "Push Notifications",
      "Offline Functionality",
      "Secure Authentication",
      "Real-time Updates",
      "App Maintenance"
    ],
    pricing: {
      basic: 50000,
      standard: 100000,
      premium: 200000
    },
    technologiesList: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"]
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    slug: "ui-ux-design",
    description: "As a leading UI/UX design agency, we create user-centered design solutions that deliver delightful experiences. We combine creativity with usability research to design interfaces that users love and businesses benefit from, driving engagement and conversions.",
    shortDescription: "Beautiful and intuitive user interface designs.",
    imageUrl: UIUX,
    icon: "🎨",
    bannerTitle: "Our UI/UX Design Services",
    bannerDescription: "We provide comprehensive UI/UX design services that combine user research, creative design, and usability testing to create interfaces that are both beautiful and functional, ensuring exceptional user experiences.",
    services: [
      {
        title: "User Experience (UX) Design",
        description: "We conduct user research, create user personas, map user journeys, and design intuitive user flows that ensure your product meets user needs and provides exceptional experiences."
      },
      {
        title: "User Interface (UI) Design",
        description: "We create visually appealing and consistent user interfaces that align with your brand identity, ensuring your product looks professional and engages users effectively."
      },
      {
        title: "Wireframing & Prototyping",
        description: "We create wireframes and interactive prototypes to visualize design concepts, test usability, and gather feedback before development, saving time and ensuring optimal design decisions."
      },
      {
        title: "Design Systems & Style Guides",
        description: "We develop comprehensive design systems and style guides that ensure design consistency across all touchpoints, making it easier for teams to maintain and scale designs."
      },
      {
        title: "Usability Testing & Research",
        description: "We conduct usability testing, user interviews, and A/B testing to validate designs, identify usability issues, and optimize user experiences based on real user feedback."
      },
      {
        title: "Responsive & Mobile Design",
        description: "We design responsive interfaces that work seamlessly across all devices - desktop, tablet, and mobile - ensuring consistent and optimal experiences regardless of screen size."
      }
    ],
    process: [
      {
        step: 1,
        title: "Research & Discovery",
        description: "We conduct comprehensive user research including user interviews, surveys, competitor analysis, and market research to understand user needs, pain points, and business goals. This foundation informs all design decisions."
      },
      {
        step: 2,
        title: "Information Architecture & Wireframing",
        description: "We create information architecture and low-fidelity wireframes to structure content, define user flows, and establish the foundation of your interface. This phase focuses on functionality and user experience."
      },
      {
        step: 3,
        title: "Visual Design & Branding",
        description: "We design high-fidelity mockups with your brand identity, color schemes, typography, and visual elements. We focus on creating visually appealing interfaces that align with your brand and engage users."
      },
      {
        step: 4,
        title: "Prototyping & Interaction Design",
        description: "We create interactive prototypes that simulate the final product, allowing stakeholders and users to experience the design. We define micro-interactions, animations, and transitions to enhance user engagement."
      },
      {
        step: 5,
        title: "Testing & Iteration",
        description: "We conduct usability testing with real users, gather feedback, and iterate on designs to optimize user experience. This ensures your product meets user expectations and achieves business goals."
      }
    ],
    technologies: [
      {
        title: "Design Tools",
        description: "We use industry-leading design tools like Figma, Adobe XD, and Sketch to create pixel-perfect designs, interactive prototypes, and collaborative design workflows that streamline the design process."
      },
      {
        title: "Prototyping Tools",
        description: "We leverage prototyping tools like InVision, Principle, and Framer to create interactive prototypes that demonstrate user flows, interactions, and animations before development."
      },
      {
        title: "User Research Tools",
        description: "We utilize research tools like UserTesting, Hotjar, and Google Analytics to gather user insights, track user behavior, and validate design decisions with data-driven evidence."
      },
      {
        title: "Design Collaboration",
        description: "We use collaboration platforms and design systems to ensure seamless communication between designers, developers, and stakeholders, maintaining design consistency and accelerating the design process."
      }
    ],
    methodologies: [
      {
        title: "User-Centered Design",
        description: "We follow user-centered design principles, putting users at the center of every design decision to create products that truly meet user needs and provide exceptional experiences."
      },
      {
        title: "Design Thinking",
        description: "We apply design thinking methodology to solve complex problems, empathize with users, define problems, ideate solutions, prototype, and test to create innovative and effective designs."
      },
      {
        title: "Agile Design Process",
        description: "We work in agile sprints, iterating quickly and incorporating feedback continuously to ensure designs evolve based on user needs and business requirements."
      },
      {
        title: "Accessibility-First Design",
        description: "We prioritize accessibility in our designs, ensuring interfaces are usable by people with disabilities and comply with WCAG guidelines for inclusive design."
      }
    ],
    industries: [
      {
        title: "E-commerce UI/UX Design",
        description: "We design e-commerce interfaces that optimize conversion rates, streamline checkout processes, and create engaging shopping experiences that drive sales and customer satisfaction."
      },
      {
        title: "SaaS Product Design",
        description: "We create intuitive SaaS interfaces that simplify complex workflows, improve user productivity, and ensure users can easily navigate and utilize software features effectively."
      },
      {
        title: "Healthcare UI/UX Design",
        description: "We design healthcare interfaces that prioritize patient safety, ease of use, and accessibility, ensuring medical professionals and patients can access and use healthcare applications effectively."
      },
      {
        title: "Fintech UI/UX Design",
        description: "We create secure and user-friendly fintech interfaces that build trust, simplify financial transactions, and ensure users can manage their finances confidently and securely."
      },
      {
        title: "Mobile App UI/UX Design",
        description: "We design mobile app interfaces that follow platform guidelines, optimize for touch interactions, and create engaging experiences that keep users coming back."
      },
      {
        title: "Enterprise Software Design",
        description: "We design enterprise software interfaces that handle complex workflows, improve efficiency, and ensure employees can effectively use business applications to accomplish their tasks."
      }
    ],
    costFactors: [
      {
        title: "Project Scope & Complexity",
        description: "The number of screens, features, and complexity of interactions significantly impact design costs. Simple projects cost less, while complex applications with extensive functionality require more design time and resources."
      },
      {
        title: "Research & Testing Requirements",
        description: "User research, usability testing, and iteration cycles affect costs. Comprehensive research and multiple testing rounds ensure better designs but require additional time and resources."
      },
      {
        title: "Design Customization",
        description: "Custom design work, unique visual styles, and extensive customization increase costs. Template-based designs are more cost-effective, while fully custom designs require more creative work."
      },
      {
        title: "Design System Development",
        description: "Creating comprehensive design systems and style guides requires additional investment but provides long-term value by ensuring design consistency and accelerating future design work."
      }
    ],
    features: [
      "User Research",
      "Wireframing",
      "Prototyping",
      "Visual Design",
      "Design Systems",
      "Usability Testing",
      "Responsive Design",
      "Design Handoff"
    ],
    pricing: {
      basic: 20000,
      standard: 40000,
      premium: 80000
    },
    technologiesList: ["Figma", "Adobe XD", "Sketch", "InVision", "Principle"]
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    slug: "graphic-design",
    description: "As a premier graphic design agency, we create creative visual solutions that communicate your brand message effectively. From logos to marketing materials, we create designs that make your brand stand out and connect with your audience.",
    shortDescription: "Creative visual designs for your brand and marketing.",
    imageUrl: UIUX,
    icon: "🖼️",
    bannerTitle: "Our Graphic Design Services",
    bannerDescription: "We provide comprehensive graphic design services that combine creativity, strategic thinking, and visual communication to create designs that effectively represent your brand and engage your target audience.",
    services: [
      {
        title: "Logo Design & Brand Identity",
        description: "We create memorable logos and comprehensive brand identity systems that reflect your brand values, differentiate you from competitors, and create lasting impressions on your audience."
      },
      {
        title: "Print Design",
        description: "We design professional print materials including brochures, flyers, business cards, posters, and catalogs that effectively communicate your message and enhance your brand presence."
      },
      {
        title: "Digital Graphics & Social Media",
        description: "We create engaging digital graphics for social media, web banners, email templates, and digital advertisements that capture attention and drive engagement across digital platforms."
      },
      {
        title: "Packaging Design",
        description: "We design eye-catching packaging that not only protects your products but also communicates your brand story, attracts customers, and influences purchasing decisions."
      },
      {
        title: "Illustration & Icon Design",
        description: "We create custom illustrations and icon sets that add personality to your brand, enhance visual communication, and create unique visual elements that set you apart."
      },
      {
        title: "Brand Guidelines & Style Guides",
        description: "We develop comprehensive brand guidelines and style guides that ensure consistent brand application across all touchpoints, maintaining brand integrity and recognition."
      }
    ],
    process: [
      {
        step: 1,
        title: "Discovery & Research",
        description: "We conduct thorough research to understand your brand, target audience, competitors, and market positioning. This foundation helps us create designs that align with your brand strategy and resonate with your audience."
      },
      {
        step: 2,
        title: "Concept Development",
        description: "We create multiple design concepts and variations, exploring different creative directions. We present initial concepts for feedback, allowing you to choose the direction that best represents your brand."
      },
      {
        step: 3,
        title: "Design Refinement",
        description: "We refine the selected concept based on your feedback, perfecting details, colors, typography, and composition. We iterate until the design meets your expectations and effectively communicates your message."
      },
      {
        step: 4,
        title: "Finalization & Delivery",
        description: "We finalize designs and prepare files in all required formats for print and digital use. We ensure designs are production-ready and provide guidelines for proper usage and application."
      },
      {
        step: 5,
        title: "Brand Application",
        description: "We help you apply your brand identity across various touchpoints, ensuring consistent brand representation and providing ongoing support for brand maintenance and evolution."
      }
    ],
    technologies: [
      {
        title: "Adobe Creative Suite",
        description: "We use industry-standard Adobe tools including Illustrator, Photoshop, and InDesign to create professional designs with precision, creativity, and attention to detail."
      },
      {
        title: "Design Software",
        description: "We leverage modern design software and tools to create vector graphics, manipulate images, and design layouts that meet professional standards and production requirements."
      },
      {
        title: "Digital Tools",
        description: "We utilize digital design tools and platforms for collaboration, file management, and design delivery, ensuring efficient workflows and seamless client communication."
      },
      {
        title: "Print Production",
        description: "We work with print production standards and specifications to ensure designs are print-ready, color-accurate, and meet quality requirements for various printing methods."
      }
    ],
    methodologies: [
      {
        title: "Brand-First Design",
        description: "We approach every design project with brand strategy in mind, ensuring designs align with brand values, messaging, and positioning to create cohesive brand experiences."
      },
      {
        title: "Creative Process",
        description: "We follow a structured creative process that balances creativity with strategic thinking, ensuring designs are both visually appealing and strategically effective."
      },
      {
        title: "Collaborative Design",
        description: "We work closely with clients throughout the design process, incorporating feedback and ensuring designs meet expectations while maintaining creative excellence."
      },
      {
        title: "Quality Assurance",
        description: "We maintain high quality standards, ensuring designs are error-free, production-ready, and meet professional standards before final delivery."
      }
    ],
    industries: [
      {
        title: "Corporate Branding",
        description: "We create professional corporate branding including logos, business cards, letterheads, and brand guidelines that establish credibility and professional presence for businesses."
      },
      {
        title: "Retail & E-commerce Design",
        description: "We design retail graphics, product packaging, and e-commerce visuals that attract customers, communicate product benefits, and drive sales in competitive markets."
      },
      {
        title: "Healthcare Design",
        description: "We create healthcare graphics that communicate medical information clearly, build trust, and ensure designs meet healthcare industry standards and regulations."
      },
      {
        title: "Food & Beverage Design",
        description: "We design appetizing food and beverage graphics, packaging, and marketing materials that entice customers and communicate brand personality in the competitive F&B industry."
      },
      {
        title: "Technology Branding",
        description: "We create modern, innovative graphics for technology companies that communicate innovation, reliability, and cutting-edge solutions in the tech industry."
      },
      {
        title: "Non-Profit Design",
        description: "We design compelling graphics for non-profit organizations that communicate mission, inspire action, and create emotional connections with supporters and donors."
      }
    ],
    costFactors: [
      {
        title: "Design Complexity",
        description: "The complexity of design work, number of concepts, and level of customization significantly impact costs. Simple designs cost less, while complex brand identity projects require more creative work and time."
      },
      {
        title: "Project Scope",
        description: "The number of deliverables, formats, and applications affect costs. Single logo designs are more affordable, while comprehensive brand identity systems with multiple applications require more investment."
      },
      {
        title: "Revisions & Iterations",
        description: "The number of revision rounds and iterations affects project costs. Clear initial direction reduces revisions, while extensive changes require additional design time and resources."
      },
      {
        title: "Usage Rights & Licensing",
        description: "Usage rights, licensing terms, and exclusivity agreements can affect costs. Standard usage rights are included, while exclusive or extended licensing may require additional investment."
      }
    ],
    features: [
      "Logo Design",
      "Brand Identity",
      "Print Design",
      "Social Media Graphics",
      "Marketing Materials",
      "Packaging Design",
      "Illustrations",
      "Brand Guidelines"
    ],
    pricing: {
      basic: 10000,
      standard: 25000,
      premium: 50000
    },
    technologiesList: ["Adobe Illustrator", "Photoshop", "InDesign", "Canva Pro"]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    slug: "digital-marketing",
    description: "As a leading digital marketing agency, we create data-driven digital marketing strategies that grow your online presence and drive conversions. We help you reach the right audience at the right time with the right message, maximizing your marketing ROI.",
    shortDescription: "Strategic digital marketing to grow your business online.",
    imageUrl: Web,
    icon: "📈",
    bannerTitle: "Our Digital Marketing Services",
    bannerDescription: "We provide comprehensive digital marketing services that combine strategic planning, creative content, and data-driven optimization to grow your online presence, attract customers, and drive business results.",
    services: [
      {
        title: "Search Engine Optimization (SEO)",
        description: "We optimize your website for search engines to improve organic rankings, increase visibility, and drive qualified traffic to your website through strategic SEO techniques and best practices."
      },
      {
        title: "Pay-Per-Click Advertising (PPC)",
        description: "We manage Google Ads, Bing Ads, and social media advertising campaigns that target your ideal customers, maximize ad performance, and optimize your advertising budget for maximum ROI."
      },
      {
        title: "Social Media Marketing",
        description: "We create and manage social media strategies across platforms like Facebook, Instagram, LinkedIn, and Twitter to build brand awareness, engage audiences, and drive conversions."
      },
      {
        title: "Content Marketing",
        description: "We develop content strategies and create engaging content including blog posts, articles, videos, and infographics that attract, engage, and convert your target audience."
      },
      {
        title: "Email Marketing",
        description: "We design and execute email marketing campaigns that nurture leads, retain customers, and drive sales through personalized, targeted email communications."
      },
      {
        title: "Marketing Analytics & Reporting",
        description: "We track, measure, and analyze marketing performance across all channels, providing insights and recommendations to optimize strategies and improve results."
      }
    ],
    process: [
      {
        step: 1,
        title: "Strategy Development & Planning",
        description: "We conduct market research, analyze competitors, define target audiences, and develop comprehensive digital marketing strategies aligned with your business goals and objectives."
      },
      {
        step: 2,
        title: "Content Creation & Development",
        description: "We create engaging, valuable content for all digital channels including website content, blog posts, social media content, email campaigns, and advertising creatives."
      },
      {
        step: 3,
        title: "Campaign Setup & Launch",
        description: "We set up and launch marketing campaigns across selected channels, ensuring proper configuration, targeting, and optimization for maximum performance and results."
      },
      {
        step: 4,
        title: "Monitoring & Management",
        description: "We continuously monitor campaign performance, manage daily operations, optimize ad spend, and adjust strategies based on real-time data and performance metrics."
      },
      {
        step: 5,
        title: "Analysis & Optimization",
        description: "We analyze campaign results, identify opportunities for improvement, and optimize strategies to enhance performance, increase ROI, and achieve marketing objectives."
      }
    ],
    technologies: [
      {
        title: "Analytics & Tracking",
        description: "We use Google Analytics, Facebook Pixel, and other tracking tools to measure website traffic, user behavior, and campaign performance, providing data-driven insights for optimization."
      },
      {
        title: "Advertising Platforms",
        description: "We leverage Google Ads, Facebook Ads, LinkedIn Ads, and other advertising platforms to reach target audiences, drive traffic, and generate leads and sales."
      },
      {
        title: "Marketing Automation",
        description: "We implement marketing automation tools like HubSpot, Mailchimp, and Marketo to automate marketing workflows, nurture leads, and improve marketing efficiency."
      },
      {
        title: "SEO Tools",
        description: "We utilize SEO tools like SEMrush, Ahrefs, and Moz to conduct keyword research, analyze competitors, track rankings, and optimize websites for search engines."
      }
    ],
    methodologies: [
      {
        title: "Data-Driven Marketing",
        description: "We base all marketing decisions on data and analytics, continuously measuring performance and optimizing strategies to improve results and maximize marketing ROI."
      },
      {
        title: "Integrated Marketing Approach",
        description: "We integrate all marketing channels and tactics to create cohesive marketing campaigns that work together to achieve business objectives and deliver consistent messaging."
      },
      {
        title: "Conversion Optimization",
        description: "We focus on conversion optimization, testing and improving landing pages, ad copy, and user experiences to maximize conversions and improve campaign effectiveness."
      },
      {
        title: "Continuous Improvement",
        description: "We follow a continuous improvement approach, regularly analyzing results, testing new strategies, and optimizing campaigns to achieve better performance over time."
      }
    ],
    industries: [
      {
        title: "E-commerce Digital Marketing",
        description: "We develop e-commerce marketing strategies including product advertising, shopping campaigns, and retargeting to drive online sales and increase revenue for online retailers."
      },
      {
        title: "B2B Digital Marketing",
        description: "We create B2B marketing strategies focusing on lead generation, account-based marketing, and LinkedIn advertising to help businesses reach and convert other businesses."
      },
      {
        title: "Healthcare Marketing",
        description: "We develop healthcare marketing strategies that comply with regulations, build patient trust, and help healthcare providers attract and retain patients through digital channels."
      },
      {
        title: "Real Estate Marketing",
        description: "We create real estate marketing campaigns including property listings, virtual tour promotions, and lead generation strategies to help real estate professionals attract buyers and sellers."
      },
      {
        title: "SaaS Marketing",
        description: "We develop SaaS marketing strategies including content marketing, product-led growth, and conversion optimization to help software companies acquire and retain customers."
      },
      {
        title: "Local Business Marketing",
        description: "We create local SEO and marketing strategies to help local businesses improve visibility in local search results, attract nearby customers, and drive foot traffic and sales."
      }
    ],
    costFactors: [
      {
        title: "Marketing Channels & Scope",
        description: "The number of marketing channels, campaign types, and marketing activities significantly impact costs. Single-channel campaigns cost less, while multi-channel strategies require more investment."
      },
      {
        title: "Advertising Budget",
        description: "Paid advertising budgets are separate from service fees. Higher ad spend typically requires more management time and optimization efforts, affecting service costs."
      },
      {
        title: "Content Requirements",
        description: "The volume and complexity of content creation affect costs. Simple content is more affordable, while extensive content creation with videos and graphics requires more resources."
      },
      {
        title: "Reporting & Analytics",
        description: "Comprehensive reporting, advanced analytics, and detailed performance analysis require additional time and expertise, affecting service costs."
      }
    ],
    features: [
      "SEO Optimization",
      "Social Media Marketing",
      "Google Ads",
      "Content Marketing",
      "Email Marketing",
      "Analytics & Reporting",
      "Conversion Optimization",
      "Marketing Automation"
    ],
    pricing: {
      basic: 15000,
      standard: 30000,
      premium: 60000
    },
    technologiesList: ["Google Analytics", "Facebook Ads", "HubSpot", "Mailchimp"]
  },
  {
    id: "branding",
    title: "Branding",
    slug: "branding",
    description: "As a premier branding agency, we create complete brand identity solutions that tell your story and connect with your audience. We create memorable brands that resonate with customers, build loyalty, and drive business growth through strategic brand positioning and visual identity.",
    shortDescription: "Complete brand identity and positioning strategies.",
    imageUrl: Mobile,
    icon: "🏷️",
    bannerTitle: "Our Branding Services",
    bannerDescription: "We provide comprehensive branding services that combine strategic thinking, creative design, and brand expertise to create powerful brand identities that differentiate you from competitors and connect with your target audience.",
    services: [
      {
        title: "Brand Strategy & Positioning",
        description: "We develop comprehensive brand strategies that define your brand positioning, values, personality, and messaging to create a strong foundation for your brand identity and marketing efforts."
      },
      {
        title: "Logo Design & Visual Identity",
        description: "We create memorable logos and comprehensive visual identity systems including colors, typography, and visual elements that effectively represent your brand and create lasting impressions."
      },
      {
        title: "Brand Voice & Messaging",
        description: "We define your brand voice, tone, and messaging framework to ensure consistent communication across all touchpoints, building brand recognition and customer connection."
      },
      {
        title: "Brand Guidelines & Style Guides",
        description: "We develop comprehensive brand guidelines and style guides that ensure consistent brand application across all channels, maintaining brand integrity and recognition."
      },
      {
        title: "Brand Assets & Applications",
        description: "We create brand assets and apply your brand identity across various touchpoints including business cards, letterheads, websites, and marketing materials for consistent brand presence."
      },
      {
        title: "Rebranding Services",
        description: "We help businesses refresh or completely rebrand, evolving brand identities to meet changing market needs while maintaining brand equity and customer recognition."
      }
    ],
    process: [
      {
        step: 1,
        title: "Brand Discovery & Research",
        description: "We conduct comprehensive research including market analysis, competitor research, audience insights, and stakeholder interviews to understand your brand, market position, and opportunities for differentiation."
      },
      {
        step: 2,
        title: "Brand Strategy Development",
        description: "We develop brand strategies that define positioning, values, personality, and messaging. We create brand architectures and frameworks that guide all brand decisions and communications."
      },
      {
        step: 3,
        title: "Visual Identity Creation",
        description: "We create visual identity systems including logo design, color palettes, typography, and visual elements. We develop multiple concepts and refine based on feedback to create distinctive brand identities."
      },
      {
        step: 4,
        title: "Brand Guidelines Documentation",
        description: "We document comprehensive brand guidelines including logo usage, color specifications, typography guidelines, and brand application rules to ensure consistent brand implementation."
      },
      {
        step: 5,
        title: "Brand Launch & Implementation",
        description: "We help launch your brand identity, apply it across touchpoints, and provide ongoing support to ensure consistent brand application and evolution over time."
      }
    ],
    technologies: [
      {
        title: "Design Tools",
        description: "We use industry-standard design tools like Adobe Creative Suite, Figma, and Sketch to create professional brand identities with precision, creativity, and attention to detail."
      },
      {
        title: "Brand Management Platforms",
        description: "We utilize brand management platforms and digital asset management systems to organize, share, and maintain brand assets for consistent brand application."
      },
      {
        title: "Research & Analytics Tools",
        description: "We leverage research tools and analytics platforms to gather market insights, analyze competitors, and validate brand strategies with data-driven evidence."
      },
      {
        title: "Collaboration Tools",
        description: "We use collaboration platforms to facilitate communication, share concepts, gather feedback, and ensure seamless collaboration throughout the branding process."
      }
    ],
    methodologies: [
      {
        title: "Strategic Branding",
        description: "We approach branding strategically, ensuring brand identity aligns with business goals, market positioning, and target audience needs to create brands that drive business results."
      },
      {
        title: "Research-Driven Process",
        description: "We base all branding decisions on thorough research and insights, ensuring brand strategies and identities are informed by market data, audience understanding, and competitive analysis."
      },
      {
        title: "Collaborative Approach",
        description: "We work closely with clients throughout the branding process, incorporating feedback and ensuring brand identities meet expectations while maintaining creative excellence and strategic alignment."
      },
      {
        title: "Long-Term Brand Building",
        description: "We design brands for longevity, creating flexible brand systems that can evolve with your business while maintaining brand recognition and equity over time."
      }
    ],
    industries: [
      {
        title: "Startup Branding",
        description: "We help startups create strong brand identities from the ground up, establishing brand foundations that support growth, attract customers, and differentiate in competitive markets."
      },
      {
        title: "Corporate Rebranding",
        description: "We help established companies refresh or rebrand their identities to reflect evolution, reach new markets, or address changing business needs while maintaining brand equity."
      },
      {
        title: "Product Branding",
        description: "We create product brand identities that communicate product benefits, differentiate from competitors, and build product recognition and loyalty in the marketplace."
      },
      {
        title: "Service Branding",
        description: "We develop service brand identities that communicate service value, build trust, and create emotional connections with customers in service-based industries."
      },
      {
        title: "Non-Profit Branding",
        description: "We create compelling brand identities for non-profit organizations that communicate mission, inspire action, and build emotional connections with supporters and donors."
      },
      {
        title: "Personal Branding",
        description: "We help individuals and thought leaders build personal brands that establish expertise, build reputation, and create opportunities for career growth and business development."
      }
    ],
    costFactors: [
      {
        title: "Brand Scope & Complexity",
        description: "The scope of branding work, from simple logo design to comprehensive brand identity systems, significantly impacts costs. Full brand identity projects require more strategic work and creative development."
      },
      {
        title: "Research & Strategy Requirements",
        description: "Comprehensive brand research, strategy development, and positioning work affect costs. Extensive research and strategic work ensure stronger brand foundations but require more time and expertise."
      },
      {
        title: "Design Complexity",
        description: "The complexity of visual identity design, number of concepts, and level of customization impact costs. Simple logos are more affordable, while complex brand systems require more creative work."
      },
      {
        title: "Brand Applications",
        description: "The number of brand applications and touchpoints affect costs. Applying brand identity across multiple channels and materials requires additional design work and resources."
      }
    ],
    features: [
      "Brand Strategy",
      "Logo Design",
      "Brand Guidelines",
      "Brand Voice & Messaging",
      "Visual Identity",
      "Brand Assets",
      "Brand Positioning",
      "Rebranding Services"
    ],
    pricing: {
      basic: 30000,
      standard: 60000,
      premium: 120000
    },
    technologiesList: ["Adobe Creative Suite", "Figma", "Brand Guidelines"]
  },
  {
    id: "rpa",
    title: "RPA",
    slug: "rpa",
    description: "As a leading RPA solutions provider, we deliver Robotic Process Automation solutions that automate repetitive tasks and streamline business processes. Save time, reduce errors, and increase efficiency with intelligent automation that transforms your operations.",
    shortDescription: "Automate repetitive tasks and streamline workflows.",
    imageUrl: UIUX,
    icon: "🤖",
    bannerTitle: "Our RPA Services",
    bannerDescription: "We provide comprehensive Robotic Process Automation services that identify automation opportunities, design efficient workflows, and implement RPA solutions that reduce costs, improve accuracy, and free up your team for strategic work.",
    services: [
      {
        title: "RPA Consulting & Assessment",
        description: "We assess your business processes, identify automation opportunities, and develop RPA strategies that deliver maximum value and ROI for your organization."
      },
      {
        title: "Process Automation Development",
        description: "We develop custom RPA bots that automate repetitive tasks, data entry, data extraction, and workflow processes, reducing manual work and improving efficiency."
      },
      {
        title: "Workflow Automation",
        description: "We automate complex business workflows including document processing, invoice processing, report generation, and data migration to streamline operations."
      },
      {
        title: "RPA Integration Services",
        description: "We integrate RPA solutions with existing systems, applications, and databases to create seamless automated workflows that work with your current technology stack."
      },
      {
        title: "RPA Maintenance & Support",
        description: "We provide ongoing RPA maintenance, monitoring, and support to ensure your automation solutions run smoothly, remain updated, and continue delivering value."
      },
      {
        title: "RPA Training & Enablement",
        description: "We provide RPA training and enablement services to help your team understand, manage, and scale RPA solutions effectively within your organization."
      }
    ],
    process: [
      {
        step: 1,
        title: "Process Analysis & Assessment",
        description: "We analyze your business processes, identify repetitive tasks and automation opportunities, and assess ROI potential to prioritize automation initiatives that deliver maximum value."
      },
      {
        step: 2,
        title: "Solution Design & Planning",
        description: "We design automation workflows, define bot requirements, and create detailed implementation plans that ensure RPA solutions meet business needs and integrate seamlessly with existing systems."
      },
      {
        step: 3,
        title: "RPA Development & Configuration",
        description: "We develop and configure RPA bots using leading RPA platforms, implementing automation logic, error handling, and exception management to ensure reliable and robust automation."
      },
      {
        step: 4,
        title: "Testing & Quality Assurance",
        description: "We conduct comprehensive testing including unit testing, integration testing, and user acceptance testing to ensure RPA solutions work correctly and meet business requirements."
      },
      {
        step: 5,
        title: "Deployment & Optimization",
        description: "We deploy RPA solutions to production, monitor performance, and continuously optimize automation to improve efficiency, reduce errors, and maximize ROI."
      }
    ],
    technologies: [
      {
        title: "RPA Platforms",
        description: "We use leading RPA platforms like UiPath, Automation Anywhere, and Blue Prism to develop robust automation solutions that are scalable, maintainable, and enterprise-ready."
      },
      {
        title: "Process Mining",
        description: "We leverage process mining tools to analyze business processes, identify bottlenecks, and discover automation opportunities for maximum efficiency gains."
      },
      {
        title: "AI & Machine Learning",
        description: "We integrate AI and machine learning capabilities with RPA to create intelligent automation that can handle unstructured data, make decisions, and learn from patterns."
      },
      {
        title: "Integration Tools",
        description: "We use integration tools and APIs to connect RPA bots with various systems, applications, and databases, enabling end-to-end automation across your technology ecosystem."
      }
    ],
    methodologies: [
      {
        title: "Agile RPA Development",
        description: "We follow agile methodologies for RPA development, allowing for iterative development, continuous feedback, and faster delivery of automation solutions."
      },
      {
        title: "Process-First Approach",
        description: "We prioritize process optimization before automation, ensuring processes are efficient and standardized before automating to maximize automation benefits."
      },
      {
        title: "Scalable Automation",
        description: "We design RPA solutions for scalability, ensuring automation can handle increased volumes and be easily extended to additional processes as your needs grow."
      },
      {
        title: "Continuous Improvement",
        description: "We implement continuous monitoring and improvement processes to optimize automation performance, reduce errors, and enhance efficiency over time."
      }
    ],
    industries: [
      {
        title: "Finance & Accounting RPA",
        description: "We automate finance and accounting processes including invoice processing, accounts payable, reconciliation, and financial reporting to improve accuracy and reduce processing time."
      },
      {
        title: "HR & Payroll Automation",
        description: "We automate HR processes including employee onboarding, payroll processing, leave management, and report generation to streamline HR operations and improve efficiency."
      },
      {
        title: "Healthcare RPA",
        description: "We automate healthcare processes including patient data entry, claims processing, appointment scheduling, and report generation while maintaining compliance and data security."
      },
      {
        title: "Insurance Automation",
        description: "We automate insurance processes including claims processing, policy administration, underwriting support, and document management to improve efficiency and customer service."
      },
      {
        title: "Manufacturing RPA",
        description: "We automate manufacturing processes including order processing, inventory management, quality reporting, and supply chain coordination to improve operational efficiency."
      },
      {
        title: "Retail & E-commerce Automation",
        description: "We automate retail processes including order processing, inventory updates, customer service responses, and report generation to handle high volumes efficiently."
      }
    ],
    costFactors: [
      {
        title: "Process Complexity",
        description: "The complexity of processes to automate, number of systems involved, and level of decision-making required significantly impact RPA development costs. Simple processes cost less, while complex workflows require more development time."
      },
      {
        title: "RPA Platform & Licensing",
        description: "RPA platform licensing costs vary by vendor and usage. Enterprise platforms typically require licensing fees, which are separate from development and implementation costs."
      },
      {
        title: "Integration Requirements",
        description: "The number of systems to integrate, complexity of integrations, and custom integration requirements affect costs. More integrations require more development and testing time."
      },
      {
        title: "Maintenance & Support",
        description: "Ongoing RPA maintenance, monitoring, updates, and support are ongoing costs. Regular maintenance ensures automation continues to work correctly as systems and processes evolve."
      }
    ],
    features: [
      "Process Automation",
      "Workflow Optimization",
      "Data Extraction",
      "API Integration",
      "Error Reduction",
      "Cost Savings",
      "Scalable Solutions",
      "Maintenance & Support"
    ],
    pricing: {
      basic: 50000,
      standard: 100000,
      premium: 200000
    },
    technologiesList: ["UiPath", "Automation Anywhere", "Blue Prism", "Python"]
  },
  {
    id: "business-modernization",
    title: "Business Modernization",
    slug: "business-modernization",
    description: "Transform your business with cutting-edge digital solutions that modernize operations, enhance efficiency, and drive growth. We help businesses transition from legacy systems to modern, scalable platforms that meet today's demands.",
    shortDescription: "Transform your business with modern digital solutions and cutting-edge technology.",
    imageUrl: Web,
    icon: "🚀",
    bannerTitle: "Our Business Modernization Services",
    bannerDescription: "We provide comprehensive business modernization services that transform legacy systems into modern, efficient, and scalable solutions for your organization.",
    services: [
      {
        title: "Digital Transformation Consulting",
        description: "Our experienced consultants help you identify modernization opportunities and create a strategic roadmap for digital transformation that aligns with your business goals."
      },
      {
        title: "Legacy System Modernization",
        description: "We modernize outdated systems and infrastructure, ensuring seamless migration to modern platforms while preserving critical business data and functionality."
      },
      {
        title: "Cloud Migration Services",
        description: "Migrate your business operations to the cloud for improved scalability, security, and cost-efficiency with our comprehensive cloud migration solutions."
      },
      {
        title: "Process Automation",
        description: "Automate manual processes and workflows to increase efficiency, reduce errors, and free up your team to focus on strategic initiatives."
      },
      {
        title: "Data Modernization",
        description: "Transform your data infrastructure with modern data management solutions, enabling better insights and decision-making capabilities."
      },
      {
        title: "Integration Services",
        description: "Integrate disparate systems and applications to create a unified, efficient technology ecosystem for your business."
      }
    ],
    process: [
      {
        step: 1,
        title: "Assessment & Strategy",
        description: "We conduct a comprehensive assessment of your current systems and processes, identifying modernization opportunities and creating a strategic roadmap."
      },
      {
        step: 2,
        title: "Planning & Design",
        description: "Develop detailed modernization plans, architecture designs, and migration strategies tailored to your business requirements."
      },
      {
        step: 3,
        title: "Implementation",
        description: "Execute modernization initiatives with minimal disruption to your business operations, ensuring smooth transitions."
      },
      {
        step: 4,
        title: "Testing & Validation",
        description: "Thoroughly test modernized systems to ensure functionality, performance, and security meet your business standards."
      },
      {
        step: 5,
        title: "Deployment & Support",
        description: "Deploy modernized solutions and provide ongoing support to ensure optimal performance and continuous improvement."
      }
    ],
    technologies: [
      {
        title: "Cloud Computing",
        description: "Leverage cloud platforms for scalable, secure, and cost-effective infrastructure solutions."
      },
      {
        title: "Microservices Architecture",
        description: "Modernize monolithic systems with microservices architecture for improved scalability and maintainability."
      },
      {
        title: "API Integration",
        description: "Connect systems and applications through modern API integrations for seamless data flow."
      },
      {
        title: "Automation Tools",
        description: "Implement automation solutions to streamline processes and reduce manual workloads."
      }
    ],
    methodologies: [
      {
        title: "Agile Transformation",
        description: "Adopt agile methodologies to improve collaboration, speed, and adaptability in your modernization efforts."
      },
      {
        title: "DevOps Implementation",
        description: "Implement DevOps practices to accelerate deployment cycles and improve system reliability."
      },
      {
        title: "Continuous Improvement",
        description: "Establish processes for continuous monitoring, optimization, and improvement of modernized systems."
      },
      {
        title: "Change Management",
        description: "Support your team through the modernization journey with comprehensive change management strategies."
      }
    ],
    industries: [
      {
        title: "Enterprise Modernization",
        description: "Transform large enterprise systems with comprehensive modernization solutions that scale with your business needs."
      },
      {
        title: "SMB Digital Transformation",
        description: "Help small and medium businesses modernize their operations with cost-effective, scalable solutions."
      },
      {
        title: "Manufacturing Modernization",
        description: "Modernize manufacturing operations with Industry 4.0 technologies and smart factory solutions."
      },
      {
        title: "Retail Digital Transformation",
        description: "Transform retail operations with modern e-commerce platforms, inventory systems, and customer engagement tools."
      }
    ],
    costFactors: [
      {
        title: "System Complexity",
        description: "The complexity of existing systems and required modernization scope significantly impacts project costs."
      },
      {
        title: "Migration Scope",
        description: "The extent of data migration, system integration, and infrastructure changes affects overall investment."
      },
      {
        title: "Timeline Requirements",
        description: "Project timelines and urgency can influence resource allocation and project costs."
      },
      {
        title: "Support & Maintenance",
        description: "Ongoing support, maintenance, and training requirements are important cost considerations."
      }
    ],
    features: [
      "Legacy System Modernization",
      "Cloud Migration",
      "Process Automation",
      "System Integration",
      "Data Modernization",
      "Digital Transformation",
      "Scalable Architecture",
      "Ongoing Support"
    ],
    pricing: {
      basic: 150000,
      standard: 350000,
      premium: 700000
    },
    technologiesList: ["AWS", "Azure", "Docker", "Kubernetes", "Microservices", "API Gateway", "CI/CD", "Monitoring Tools"]
  },
  {
    id: "salesforce",
    title: "Salesforce",
    slug: "salesforce",
    description: "Maximize your Salesforce investment with expert implementation, customization, and optimization services. We help businesses leverage Salesforce to improve sales, customer service, and operational efficiency.",
    shortDescription: "Expert Salesforce implementation, customization, and optimization services.",
    imageUrl: Web,
    icon: "☁️",
    bannerTitle: "Our Salesforce Services",
    bannerDescription: "We provide comprehensive Salesforce solutions that help you maximize your CRM investment and drive business growth through expert implementation and customization.",
    services: [
      {
        title: "Salesforce Implementation",
        description: "Complete Salesforce implementation services from planning to deployment, ensuring your CRM is configured to meet your business needs."
      },
      {
        title: "Salesforce Customization",
        description: "Customize Salesforce to match your unique business processes with custom objects, fields, workflows, and automation."
      },
      {
        title: "Sales Cloud Optimization",
        description: "Optimize your sales processes with Sales Cloud features including lead management, opportunity tracking, and sales forecasting."
      },
      {
        title: "Service Cloud Solutions",
        description: "Enhance customer service with Service Cloud implementation, including case management, knowledge base, and customer portal."
      },
      {
        title: "Marketing Cloud Integration",
        description: "Integrate Marketing Cloud to create personalized customer journeys and automated marketing campaigns."
      },
      {
        title: "Salesforce App Development",
        description: "Develop custom Salesforce applications using Lightning Platform to extend functionality and meet specific business requirements."
      }
    ],
    process: [
      {
        step: 1,
        title: "Discovery & Planning",
        description: "Understand your business requirements, processes, and goals to create a comprehensive Salesforce implementation plan."
      },
      {
        step: 2,
        title: "Configuration & Customization",
        description: "Configure Salesforce org settings and customize the platform to match your business processes and requirements."
      },
      {
        step: 3,
        title: "Data Migration",
        description: "Migrate existing data to Salesforce with data cleansing, mapping, and validation to ensure data integrity."
      },
      {
        step: 4,
        title: "Integration & Testing",
        description: "Integrate Salesforce with existing systems and conduct thorough testing to ensure all functionality works as expected."
      },
      {
        step: 5,
        title: "Training & Deployment",
        description: "Provide comprehensive user training and deploy Salesforce to your organization with ongoing support."
      }
    ],
    technologies: [
      {
        title: "Sales Cloud",
        description: "Optimize sales processes with Sales Cloud features for lead management, opportunity tracking, and forecasting."
      },
      {
        title: "Service Cloud",
        description: "Enhance customer service with Service Cloud solutions for case management and customer support."
      },
      {
        title: "Marketing Cloud",
        description: "Create personalized marketing campaigns and customer journeys with Marketing Cloud automation."
      },
      {
        title: "Lightning Platform",
        description: "Build custom applications and extend Salesforce functionality with Lightning Platform development."
      }
    ],
    methodologies: [
      {
        title: "Agile Salesforce Implementation",
        description: "Use agile methodologies for iterative Salesforce implementation and continuous improvement."
      },
      {
        title: "Best Practices",
        description: "Follow Salesforce best practices and industry standards for optimal platform performance."
      },
      {
        title: "Change Management",
        description: "Support user adoption with comprehensive change management and training programs."
      },
      {
        title: "Continuous Optimization",
        description: "Continuously optimize Salesforce configuration and processes based on usage and business needs."
      }
    ],
    industries: [
      {
        title: "Salesforce for Sales Teams",
        description: "Empower sales teams with Sales Cloud features including lead management, opportunity tracking, and sales analytics."
      },
      {
        title: "Salesforce for Customer Service",
        description: "Enhance customer service operations with Service Cloud solutions for case management and support."
      },
      {
        title: "Salesforce for Marketing",
        description: "Drive marketing effectiveness with Marketing Cloud integration and campaign automation."
      },
      {
        title: "Enterprise Salesforce",
        description: "Implement enterprise-grade Salesforce solutions with advanced features and custom development."
      }
    ],
    costFactors: [
      {
        title: "Salesforce Edition",
        description: "The Salesforce edition (Essentials, Professional, Enterprise, Unlimited) affects licensing and feature availability costs."
      },
      {
        title: "Customization Complexity",
        description: "The level of customization, custom development, and integration requirements impact project costs."
      },
      {
        title: "User Count",
        description: "The number of Salesforce users and required licenses significantly affects overall investment."
      },
      {
        title: "Integration Requirements",
        description: "Complex integrations with existing systems and third-party applications can increase project costs."
      }
    ],
    features: [
      "Sales Cloud Implementation",
      "Service Cloud Setup",
      "Marketing Cloud Integration",
      "Custom App Development",
      "Data Migration",
      "Process Automation",
      "User Training",
      "Ongoing Support"
    ],
    pricing: {
      basic: 80000,
      standard: 200000,
      premium: 400000
    },
    technologiesList: ["Sales Cloud", "Service Cloud", "Marketing Cloud", "Lightning Platform", "Apex", "Visualforce", "LWC", "Salesforce APIs"]
  },
  {
    id: "ai-development",
    title: "AI Development",
    slug: "ai-development",
    description: "Harness the power of artificial intelligence to transform your business operations. We develop AI-powered solutions that enhance efficiency, automate processes, and provide intelligent insights for better decision-making.",
    shortDescription: "AI-powered solutions that transform business operations and drive innovation.",
    imageUrl: Web,
    icon: "🤖",
    bannerTitle: "Our AI Development Services",
    bannerDescription: "We provide cutting-edge AI development services that combine machine learning, deep learning, and advanced algorithms to create intelligent solutions for your business.",
    services: [
      {
        title: "Machine Learning Solutions",
        description: "Develop custom machine learning models and algorithms tailored to your business needs for predictive analytics and intelligent automation."
      },
      {
        title: "Deep Learning Applications",
        description: "Build deep learning solutions for complex problems including image recognition, natural language processing, and pattern recognition."
      },
      {
        title: "Natural Language Processing",
        description: "Implement NLP solutions for chatbots, sentiment analysis, text classification, and automated content generation."
      },
      {
        title: "Computer Vision",
        description: "Develop computer vision applications for image and video analysis, object detection, and visual recognition systems."
      },
      {
        title: "AI Chatbots & Virtual Assistants",
        description: "Create intelligent chatbots and virtual assistants that enhance customer service and automate interactions."
      },
      {
        title: "Predictive Analytics",
        description: "Build predictive analytics solutions that forecast trends, identify patterns, and support data-driven decision-making."
      }
    ],
    process: [
      {
        step: 1,
        title: "Problem Analysis",
        description: "Analyze your business challenges and identify opportunities where AI can provide value and solve problems."
      },
      {
        step: 2,
        title: "Data Preparation",
        description: "Collect, clean, and prepare data for AI model training, ensuring data quality and relevance."
      },
      {
        step: 3,
        title: "Model Development",
        description: "Develop and train AI models using appropriate algorithms and frameworks for your specific use case."
      },
      {
        step: 4,
        title: "Testing & Validation",
        description: "Test AI models thoroughly, validate accuracy, and optimize performance for production deployment."
      },
      {
        step: 5,
        title: "Deployment & Monitoring",
        description: "Deploy AI solutions to production and implement monitoring systems to ensure continued performance and accuracy."
      }
    ],
    technologies: [
      {
        title: "Machine Learning",
        description: "Leverage machine learning algorithms for predictive modeling, classification, and pattern recognition."
      },
      {
        title: "Deep Learning",
        description: "Use deep learning neural networks for complex AI applications including image and speech recognition."
      },
      {
        title: "Natural Language Processing",
        description: "Implement NLP for text analysis, language understanding, and automated communication."
      },
      {
        title: "Computer Vision",
        description: "Develop computer vision solutions for image and video analysis and visual recognition."
      }
    ],
    methodologies: [
      {
        title: "Agile AI Development",
        description: "Use agile methodologies for iterative AI development and continuous model improvement."
      },
      {
        title: "MLOps Practices",
        description: "Implement MLOps practices for efficient model deployment, monitoring, and lifecycle management."
      },
      {
        title: "Data-Driven Approach",
        description: "Follow data-driven development practices to ensure AI solutions are built on quality data."
      },
      {
        title: "Continuous Learning",
        description: "Implement continuous learning systems to improve AI model performance over time."
      }
    ],
    industries: [
      {
        title: "AI for Healthcare",
        description: "Develop AI solutions for healthcare including diagnostic assistance, patient monitoring, and medical image analysis."
      },
      {
        title: "AI for Finance",
        description: "Create AI-powered financial solutions for fraud detection, risk assessment, and algorithmic trading."
      },
      {
        title: "AI for Retail",
        description: "Implement AI solutions for retail including recommendation systems, inventory optimization, and customer analytics."
      },
      {
        title: "AI for Manufacturing",
        description: "Develop AI solutions for manufacturing including predictive maintenance, quality control, and process optimization."
      }
    ],
    costFactors: [
      {
        title: "AI Complexity",
        description: "The complexity of AI models, algorithms, and required accuracy levels significantly impact development costs."
      },
      {
        title: "Data Requirements",
        description: "Data collection, preparation, and quality requirements affect project scope and costs."
      },
      {
        title: "Infrastructure Needs",
        description: "Computing infrastructure, cloud resources, and hardware requirements influence overall investment."
      },
      {
        title: "Integration Complexity",
        description: "The complexity of integrating AI solutions with existing systems affects development and deployment costs."
      }
    ],
    features: [
      "Machine Learning Models",
      "Deep Learning Solutions",
      "NLP Applications",
      "Computer Vision",
      "AI Chatbots",
      "Predictive Analytics",
      "Model Training & Optimization",
      "AI Integration Services"
    ],
    pricing: {
      basic: 200000,
      standard: 500000,
      premium: 1000000
    },
    technologiesList: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "NLTK", "AWS SageMaker", "Google AI Platform"]
  },
  {
    id: "devops",
    title: "DevOps",
    slug: "devops",
    description: "Accelerate software delivery and improve reliability with comprehensive DevOps services. We help organizations implement DevOps practices, automate workflows, and establish CI/CD pipelines for faster, more reliable deployments.",
    shortDescription: "DevOps services that accelerate delivery and improve software reliability.",
    imageUrl: Web,
    icon: "⚙️",
    bannerTitle: "Our DevOps Services",
    bannerDescription: "We provide comprehensive DevOps solutions that streamline development workflows, automate deployments, and ensure reliable software delivery.",
    services: [
      {
        title: "CI/CD Pipeline Implementation",
        description: "Set up continuous integration and continuous deployment pipelines to automate testing, building, and deployment processes."
      },
      {
        title: "Infrastructure as Code",
        description: "Implement Infrastructure as Code (IaC) solutions using tools like Terraform and CloudFormation for automated infrastructure management."
      },
      {
        title: "Containerization & Orchestration",
        description: "Containerize applications with Docker and orchestrate with Kubernetes for scalable, portable deployments."
      },
      {
        title: "Cloud Infrastructure Setup",
        description: "Design and implement cloud infrastructure on AWS, Azure, or GCP with best practices for security and scalability."
      },
      {
        title: "Monitoring & Logging",
        description: "Set up comprehensive monitoring, logging, and alerting systems for proactive issue detection and resolution."
      },
      {
        title: "DevOps Consulting",
        description: "Provide DevOps strategy consulting to help organizations adopt DevOps practices and improve development workflows."
      }
    ],
    process: [
      {
        step: 1,
        title: "Assessment & Strategy",
        description: "Assess current development and deployment processes, identify bottlenecks, and create a DevOps transformation strategy."
      },
      {
        step: 2,
        title: "Tool Selection & Setup",
        description: "Select appropriate DevOps tools and set up infrastructure for CI/CD, monitoring, and automation."
      },
      {
        step: 3,
        title: "Pipeline Development",
        description: "Develop CI/CD pipelines, automation scripts, and deployment workflows tailored to your development process."
      },
      {
        step: 4,
        title: "Testing & Optimization",
        description: "Test DevOps workflows, optimize performance, and ensure reliability of automated processes."
      },
      {
        step: 5,
        title: "Training & Support",
        description: "Train your team on DevOps practices and provide ongoing support for continuous improvement."
      }
    ],
    technologies: [
      {
        title: "CI/CD Tools",
        description: "Implement CI/CD solutions using Jenkins, GitLab CI, GitHub Actions, or Azure DevOps for automated workflows."
      },
      {
        title: "Container Technologies",
        description: "Use Docker and Kubernetes for containerization and orchestration of applications and services."
      },
      {
        title: "Cloud Platforms",
        description: "Leverage AWS, Azure, or GCP cloud platforms for scalable infrastructure and managed services."
      },
      {
        title: "Monitoring Solutions",
        description: "Implement monitoring and logging solutions like Prometheus, Grafana, and ELK stack for observability."
      }
    ],
    methodologies: [
      {
        title: "Agile DevOps",
        description: "Combine agile development practices with DevOps for faster iteration and continuous delivery."
      },
      {
        title: "Infrastructure as Code",
        description: "Use IaC practices to manage infrastructure programmatically and ensure consistency."
      },
      {
        title: "Continuous Improvement",
        description: "Establish processes for continuous monitoring, feedback, and improvement of DevOps practices."
      },
      {
        title: "Security Integration",
        description: "Integrate security practices (DevSecOps) throughout the development and deployment lifecycle."
      }
    ],
    industries: [
      {
        title: "DevOps for Startups",
        description: "Help startups establish DevOps practices from the beginning for scalable, efficient development workflows."
      },
      {
        title: "Enterprise DevOps",
        description: "Transform enterprise development processes with comprehensive DevOps implementation and cultural change."
      },
      {
        title: "Cloud-Native DevOps",
        description: "Implement cloud-native DevOps practices for modern, scalable application architectures."
      },
      {
        title: "Legacy System DevOps",
        description: "Modernize legacy systems with DevOps practices while maintaining stability and reliability."
      }
    ],
    costFactors: [
      {
        title: "Infrastructure Scale",
        description: "The scale of infrastructure, number of applications, and deployment frequency affect DevOps setup costs."
      },
      {
        title: "Tool Licensing",
        description: "DevOps tool licensing, cloud service costs, and infrastructure expenses impact overall investment."
      },
      {
        title: "Complexity Level",
        description: "The complexity of existing systems, integration requirements, and customization needs affect project costs."
      },
      {
        title: "Team Training",
        description: "Training requirements and change management efforts for DevOps adoption influence project scope."
      }
    ],
    features: [
      "CI/CD Pipeline Setup",
      "Infrastructure as Code",
      "Container Orchestration",
      "Cloud Infrastructure",
      "Monitoring & Logging",
      "Automated Testing",
      "Security Integration",
      "DevOps Consulting"
    ],
    pricing: {
      basic: 100000,
      standard: 250000,
      premium: 500000
    },
    technologiesList: ["Jenkins", "GitLab CI", "Docker", "Kubernetes", "Terraform", "AWS", "Azure", "Ansible", "Prometheus"]
  },
  {
    id: "on-demand",
    title: "On Demand",
    slug: "on-demand",
    description: "Get expert development resources when you need them with our on-demand services. Access skilled developers, designers, and consultants on a flexible basis to scale your team and accelerate project delivery.",
    shortDescription: "Flexible on-demand development resources to scale your team and accelerate delivery.",
    imageUrl: Web,
    icon: "⚡",
    bannerTitle: "Our On-Demand Services",
    bannerDescription: "We provide flexible on-demand development services that give you access to expert resources when you need them, helping you scale your team and meet project deadlines.",
    services: [
      {
        title: "On-Demand Developers",
        description: "Access skilled developers with expertise in various technologies to augment your team or handle specific projects."
      },
      {
        title: "On-Demand Designers",
        description: "Get UI/UX designers and graphic designers on-demand to handle design projects and create visual assets."
      },
      {
        title: "On-Demand Consultants",
        description: "Engage expert consultants for technical guidance, architecture reviews, and strategic technology decisions."
      },
      {
        title: "Project-Based Development",
        description: "Hire dedicated resources for specific projects with clear deliverables and timelines."
      },
      {
        title: "Hourly Development Services",
        description: "Pay for development services on an hourly basis for maximum flexibility and cost control."
      },
      {
        title: "Emergency Support",
        description: "Get immediate access to developers for urgent bug fixes, critical updates, and emergency support needs."
      }
    ],
    process: [
      {
        step: 1,
        title: "Requirement Analysis",
        description: "Understand your project requirements, timeline, and resource needs to match the right talent."
      },
      {
        step: 2,
        title: "Resource Matching",
        description: "Match you with skilled professionals who have the right expertise and availability for your project."
      },
      {
        step: 3,
        title: "Onboarding & Setup",
        description: "Quickly onboard resources, set up communication channels, and establish project workflows."
      },
      {
        step: 4,
        title: "Development & Delivery",
        description: "Resources work on your project with regular updates and deliverables according to your timeline."
      },
      {
        step: 5,
        title: "Review & Handoff",
        description: "Review deliverables, provide feedback, and ensure smooth handoff of completed work."
      }
    ],
    technologies: [
      {
        title: "Full-Stack Development",
        description: "Access full-stack developers skilled in both frontend and backend technologies for complete solutions."
      },
      {
        title: "Specialized Expertise",
        description: "Get developers with specialized skills in specific technologies, frameworks, or domains."
      },
      {
        title: "Design Services",
        description: "Access UI/UX designers and graphic designers for all your design needs."
      },
      {
        title: "Consulting Services",
        description: "Engage technical consultants for architecture, strategy, and expert guidance."
      }
    ],
    methodologies: [
      {
        title: "Flexible Engagement",
        description: "Choose from hourly, project-based, or dedicated resource engagement models."
      },
      {
        title: "Agile Collaboration",
        description: "Work with on-demand resources using agile methodologies for efficient collaboration."
      },
      {
        title: "Quick Turnaround",
        description: "Get resources quickly with fast onboarding and immediate project start."
      },
      {
        title: "Scalable Teams",
        description: "Scale your team up or down based on project needs and workload."
      }
    ],
    industries: [
      {
        title: "Startup Support",
        description: "Help startups scale their development teams quickly with on-demand resources without long-term commitments."
      },
      {
        title: "Enterprise Augmentation",
        description: "Augment enterprise teams with specialized skills and additional capacity for specific projects."
      },
      {
        title: "Project-Based Work",
        description: "Provide dedicated resources for specific projects with clear scope and deliverables."
      },
      {
        title: "Emergency Support",
        description: "Offer immediate access to developers for urgent fixes and critical project needs."
      }
    ],
    costFactors: [
      {
        title: "Resource Type",
        description: "The type of resource (developer, designer, consultant) and skill level affect hourly or project rates."
      },
      {
        title: "Engagement Model",
        description: "Hourly, project-based, or dedicated resource models have different pricing structures."
      },
      {
        title: "Project Duration",
        description: "Project length and timeline requirements can influence resource availability and costs."
      },
      {
        title: "Skill Requirements",
        description: "Specialized skills, experience level, and technology expertise impact resource costs."
      }
    ],
    features: [
      "On-Demand Developers",
      "On-Demand Designers",
      "Technical Consultants",
      "Flexible Engagement",
      "Quick Onboarding",
      "Project-Based Work",
      "Hourly Services",
      "Emergency Support"
    ],
    pricing: {
      basic: 50000,
      standard: 150000,
      premium: 300000
    },
    technologiesList: ["React", "Node.js", "Python", "Java", "Mobile Development", "UI/UX Design", "Cloud Services", "Various Technologies"]
  }
];

/** Map retired /blog/... hrefs to the closest live money URL (internal chrome only). */
function liveHrefForRetiredBlog(href) {
  const s = String(href || "").toLowerCase();
  if (!s.startsWith("/blog/")) return href;
  const slug = s.replace(/^\/blog\//, "").replace(/\/+$/, "").split(/[?#]/)[0];
  // Keep live markdown guides intact — only rewrite known 410 slugs.
  if (!isRetiredBlogSlug(slug)) return href;
  if (s.includes("ecommerce") || s.includes("shopify") || s.includes("woocommerce")) {
    return "/solutions/ecommerce-website-development";
  }
  if (
    s.includes("flutter") ||
    s.includes("react-native") ||
    s.includes("mobile") ||
    s.includes("play-store") ||
    s.includes("ios") ||
    s.includes("android") ||
    s.includes("app-")
  ) {
    return "/services/mobile-app-development";
  }
  if (s.includes("mlm")) return "/services/mlm-crm-development";
  if (s.includes("fintech") || s.includes("bbps") || s.includes("aeps")) {
    return "/services/fintech-app-development";
  }
  if (s.includes("website") || s.includes("nextjs") || s.includes("react-server")) {
    return "/services/website-development";
  }
  if (s.includes("software") || s.includes("crm") || s.includes("erp")) {
    return "/services/software-development";
  }
  return "/services";
}

function scrubRetiredBlogLinks(value) {
  if (typeof value === "string") {
    return value.replace(/\]\(\/blog\/[a-z0-9-]+\)/gi, (match) => {
      const href = match.slice(2, -1); // /blog/...
      return `](${liveHrefForRetiredBlog(href)})`;
    }).replace(/href:\s*"(\/blog\/[a-z0-9-]+)"/gi, (_, href) => {
      return `href: "${liveHrefForRetiredBlog(href)}"`;
    });
  }
  if (Array.isArray(value)) {
    return value.map(scrubRetiredBlogLinks);
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const [key, child] of Object.entries(value)) {
      if (key === "href" && typeof child === "string" && child.startsWith("/blog/")) {
        out[key] = liveHrefForRetiredBlog(child);
      } else {
        out[key] = scrubRetiredBlogLinks(child);
      }
    }
    return out;
  }
  return value;
}

function withPageSeo(service) {
  const extra = servicePageSeo[service.slug];
  const merged = extra ? { ...service, ...extra } : service;
  return scrubRetiredBlogLinks(merged);
}

export const services = [...coreServices, ...nicheServices].map(withPageSeo);

if (process.env.NODE_ENV !== "production") {
  const missing = services.filter((service) => !service.metaTitle);
  if (missing.length) {
    console.warn(
      "[seo] Service pages missing unique metaTitle:",
      missing.map((service) => service.slug).join(", ")
    );
  }
}

export const getServiceBySlug = (slug) => {
  return services.find((service) => service.slug === slug);
};

