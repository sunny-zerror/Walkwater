// Text of the pages under /expertise. One entry per page, keyed by its address.
// Block types: heading, text (paragraphs), lead (blue line), quote, list, cards (photo cards), case studies, tiles.
import { RiCapsuleLine, RiCpuLine, RiSettings4Line, RiShoppingCartLine, RiStockLine } from "@remixicon/react";

export const expertisePages = {
  "ceo-board-search": {
    title: "CEO & Board Search",
    imgAlt: "Water splashing up into the shape of a crown",
    blocks: [
      {
        heading: "CEO Practice",
        text: [
          "The rise of newer sectors and areas which never existed a few years ago has made the nature of the CEO’s role much more unpredictable and challenging.",
          "Besides being the leader of the company and responsible for its proper functioning, the CEO is also the custodian of the company’s values, culture and corporate governance standards. Over the last decade and with the ever-increasing dominance of AI and technology, the role of a CEO has grown to become far more complex and demanding.",
          "A CEO for an industrial major significantly differs from that of a technology start-up, and the fact is that the right candidates for both types are few and far between. WalkWater Talent Advisors’ unique solutioning approach to CEO searches differentiates us from the rest.",
          "We have designed a focused, structured, and result driven search and engagement process for identifying the right candidates to lead companies. Deep domain expertise and process rigour along with access to leaders across industries is our main differentiator.",
          "Led by our founders, the CEO practice brings to the fore the best qualities of WalkWater Talent Advisors. Our demonstrated success in closing tough and critical senior searches across domains and doing the basics right time and again, is the foundation of our CEO practice.",
        ],
      },
      {
        heading: "Board Practice",
        text: [
          "One of the most critical aspects of a company’s prudent functioning, in matters of governance, strategy, culture, ethics and compliance – is a strong, relevant and involved Board of Directors. A lesser than optimum board has led to significant short term and long-term issues in various companies.",
          "With the rise of start-ups and younger entrepreneurs leading the charge, the need for seasoned advice and mentors on strategic and operational business issues is ever increasing.",
          "A member of the Board is a person of repute, integrity and success and someone who the CEO or founder can depend on for the right direction and advice.",
          "They also need to have the maturity to allow go getter CEOs and operational managers a culture of achievement, balanced with responsibility. It’s clearly easier said than done.",
          "WalkWater Talent Advisors brings a mature, yet innovative approach to Board hiring. Our industry connects across sectors, gives us an on-ground understanding of most Board-ready professionals.",
          "Trust us with your Board of Director needs. You will see a simple, yet surprisingly effective process that works.",
        ],
      },
    ],
    list: {
      heading: "A representative list of CEOs hired by us are as follows:",
      items: [
        "CEO – PE funded Consumer Company in the Personal Care sector",
        "Managing Director and SVP – Leading global Enterprise Software company",
        "CEO – Fast growing Startup in India",
        "CEO – A Large Indo–US JV in the Building Materials vertical",
        "CEO – A Large UK based Aero Engine Manufacturer",
        "India Site Leader, Global Shared Services – Global Fortune 50 Industrial conglomerate",
        "Country Head – German MNC in the Energy sector",
        "Country Manager Sri Lanka – World’s largest player in the lighting industry",
        "CEO – A Financial Services major in India",
        "Global CEO – A leading Industrial Company",
        "CEO – Projects Business of India's largest conglomerate",
        "CEO – Real Estate and Infrastructure Business of India's largest conglomerate",
      ],
    },
    cases: {
      heading: "Case Studies",
      tabs: [
        { id: "industrial-cases", label: "Industrial", group: "ceo-board-search", sector: "industrial" },
        { id: "technology-cases", label: "Technology", group: "ceo-board-search", sector: "technology" },
        { id: "consumer-cases", label: "Consumer", group: "ceo-board-search", sector: "consumer" },
      ],
    },
  },

  "talent-core": {
    title: "Talent Core",
    imgAlt: "Clear glass sphere holding a water line, on a pale blue background",
    blocks: [
      {
        text: [
          "Talent Core is WalkWater’s specialized Executive Search offering focused on finding Core Leadership Talent of the organization. These leaders create the vision, drive change, train and create more leaders, deliver results, and create a high performing organization/function. In the emerging age of AI, the importance of having the right leader has increased; however, leadership hiring is a big challenge.",
          "Our understanding of the Art and Science of identifying and conducting the right assessment process makes us your ideal partner for critical/niche roles and leadership talent.",
          "With our deep market connect, reputation, empathy, ability to connect the dots and quest to look beyond the obvious, we have been able to deliver each time, often by looking beyond the resume or industry experience to find candidates who might not seem obvious at first glance. This is further enhanced by our understanding of AI.",
          "Over the years, we have also realised that each industry operates with its own set of technicalities, nuances and context. A deeper understanding of the domain is hence critical in finding the right leaders. At WalkWater, we have institutionalised our industry approach into 5 Practices – Industrial, Technology, Consumer, Pharma and BFSI.",
          "Each Practice consists of industry experts with an in-depth understanding of specific domains, strong network of industry specific relationships and a consultative approach to advising clients on changing trends in their sectors. Many of our Practice Leaders started their careers in the industry sectors they now lead.",
          "WalkWater’s Talent Core team has worked with global search firms and hence realizes the client’s need to find a balanced solution.",
        ],
      },
    ],
    tiles: {
      heading: "Industry Practices",
      items: [
        { title: "Industrial, Energy & Process", Icon: RiSettings4Line, href: "/industry/industrial-energy-process" },
        { title: "Technology & Digital", Icon: RiCpuLine, href: "/industry/technology-digital" },
        { title: "Consumer, Retail, Media & Services", Icon: RiShoppingCartLine, href: "/industry/consumer-retail-media" },
        { title: "Pharma, Healthcare & Lifesciences", Icon: RiCapsuleLine, href: "/industry/pharma-healthcare" },
        { title: "Banking, Financial Services & Consulting", Icon: RiStockLine, href: "/industry/banking-financial-services" },
      ],
    },
  },

  "talent-advisory": {
    title: "Talent Advisory",
    imgAlt: "Water droplet above ripples spreading across a blue surface",
    blocks: [
      {
        text: [
          "Organizations at different stages are seeking information about talent trends, market compensation and talent related, sector specific data. This information is extremely valuable for them to make key strategic decisions.",
          "The WalkWater Talent Advisory team carries out such advisory interventions in a focused, structured, and professional manner. These are specific to talent acquisition and in some cases Talent Retention and Critical Resource Planning.",
          "The WalkWater team has completed more than 60 advisory studies across industry sectors. We have helped MNCs, Indian companies and start-ups better plan their talent strategies, motivate their people and get a pulse of the Indian talent market.",
          "These projects are done in close partnership with the Business and HR Leaders in our client organizations. Each study follows a detailed and structured methodology, which draws upon our years of experience of working in different talent markets, sectoral expertise, network of industry contacts and understanding of talent and organizations.",
        ],
        lead: "We have successfully delivered Advisory Interventions in the following areas:",
        cards: [
          { title: "Compensation & Benefits Survey", img: "/images/expertise/compensation-benefits-survey.webp" },
          { title: "Competitive Intelligence", img: "/images/expertise/competitive-intelligence.webp" },
          { title: "Recruitment Process Diagnostic", img: "/images/expertise/recruitment-process-diagnostic.webp" },
          { title: "Market Environment Survey", img: "/images/expertise/market-environment-survey.webp" },
        ],
      },
    ],
    cases: { heading: "Case Studies", tabs: [{ id: "cases", label: "Case Studies", group: "talent-advisory" }] },
  },

  "entrepreneurial-services": {
    title: "Entrepreneurial Services",
    imgAlt: "Start-up team working on laptops around a wooden table",
    blocks: [
      {
        text: [
          "Start-ups are rewriting the rules of business, finding new ways to solve old problems. Driving growth in such a set-up requires leaders who are quick learners, willing to take calculated risks and break away from conventional biases. With our understanding of the make-up of the Indian entrepreneur, we’ve built a unique engagement methodology for start-ups that has proven to be extremely effective.",
          "One of the most critical issues facing all entrepreneurs is the right talent acquisition at the right time and at the right cost with the right cultural fit. In the absence of similar reference points in industry, the founding teams are also challenged in creating the right organizational structures and providing correct compensation & benefit plans.",
          "The WalkWater leadership team has in-depth experience in working with more than 140 startups and advising successful entrepreneurs across the lifecycle from Advisory to Acquisition of talent. It is this experience which we bring to our specially designed Entrepreneurial Services offering. We spend time and effort in advising entrepreneurs on a host of talent-related issues and design solutions to address their short and long-term talent needs.",
        ],
      },
    ],
  },

  diversity: {
    title: "Diversity",
    imgAlt: "People of different backgrounds joining hands in a circle",
    blocks: [
      {
        quote: { text: "A diverse mix of voices leads to better discussions, decisions, and outcomes for everyone.", by: "Sundar Pichai, Google CEO" },
        text: [
          "India being a country of many languages and ethnicities makes for a very complex yet a very compelling landscape, for understanding the role of diversity and inclusion. Unfortunately, in India where women comprise only about 28% of the organized workforce the bias is against them. It is factually correct to say that having greater women participation will positively impact the GDP of India. A 2015 study stated that increasing women’s labour force participation by 10 percentage points could add $700 Bn to India’s GDP by 2025.",
          "While the regulators and the government do their bit, the responsibility of driving diversity and inclusion on the ground largely lies with the organizations. Participation of women in forums which are involved in critical decision-making is yet another measure of an organization’s success in eliminating gender bias. This could be in the form of women being part of the CXO level, Board of Directors or special decision-making bodies of an organization. Data indicates that companies with greater gender diversity outperform those with less often by as much as 30%.",
          "As an organization, WalkWater firmly believes that one of the key reasons for our success has been because of the adoption of the diversity and inclusion agenda into our value systems and culture agenda. As a result, more than 60% of our employees are women and they constitute more than 50% of our leadership team. However, hiring women into leadership roles continues to be the most important Hiring challenge facing Companies across sectors.",
        ],
      },
    ],
    lists: [
      {
        heading: "WalkWater’s Diversity Practice has partnered clients in 3 broad areas:",
        items: [
          "Help clients consider what types of diverse talent would add to their cultures.",
          "We help them map diverse talent and build a pipeline of diversity leaders across levels and functions thus helping companies bring a proactive approach to their D&I Strategy.",
          "Engage in closing diversity leadership searches in functions where diversity talent is very scarce – e.g. Research and Product Development, CIO, Indirect Procurement etc.",
        ],
      },
      {
        heading: "A representative list of women leaders hired for leadership roles by us are as follows:",
        items: [
          "Senior GM – Indirect Procurement, Leading MNC Consumer Company",
          "GM – Supply Chain, Leading MNC Consumer Company",
          "VP – Supply Technical, Leading MNC Consumer Company",
          "Senior Director – C&B, Leading MNC Consumer Company",
          "Head – Manufacturing, Global Consumer Company",
          "VP – CAE, R&D Center of a leading MNC Auto Company",
          "Director – R&D, Fortune 500 major in Energy & Automation",
          "Director – EES, Global Technology Center of Consumer MNC company",
          "Director – Marketing, South Asia, Global major in Agri business",
          "Head – Finance & Commercial, Fast growing Lifesciences Company",
          "VP – ITG, Global Software Product Company",
          "VP – Agency, Global Leader in Data-Driven Marketing Company",
        ],
      },
    ],
    cases: { heading: "Case Studies", tabs: [{ id: "cases", label: "Case Studies", group: "diversity" }] },
  },

  "pe-vc": {
    title: "PE & VC",
    imgAlt: "Office towers seen from the street below",
    blocks: [
      {
        text: [
          "The Private Equity and Venture Capital industry has been active in India since the 1990s. With the high growth rate of the Indian economy, the PE and VC industry has also grown from strength to strength.",
          "Since inception, WalkWater has been working closely with the PE and VC industry to help them understand the talent market and assist the portfolio companies in identifying and onboarding the right talent at leadership levels. Talent has been the main differentiator between a successful high performing portfolio company and one that held promise.",
          "We have advised more than 150 portfolio companies on hiring talent. This has helped us gain immense understanding of the backgrounds of promoters/entrepreneurs, the goals of the PE/VC fund and then accordingly offer the right talent solution. WalkWater understands the nuances of finding talent at various points of a company’s life cycle and our methods and processes are tailored accordingly. Our partnership with many PE and VC firms in complex situations has meant stronger companies and better returns to investors.",
          "We have successfully demonstrated the knack of finding leaders who can navigate erstwhile promoter driven companies through tough times. We have also assisted the PE/VC Partners as well as portfolio companies create the right organizational structures and correct compensation & benefit plans.",
        ],
      },
    ],
  },
};
