
import React from 'react';
import ArticleCard from './components/ArticleCard';
import { Leaf, Wind, Info } from 'lucide-react';

const THAI_ARTICLE = {
  title: "สิ่งแวดล้อมใกล้ตัวที่เราทุกคนช่วยกันได้",
  content: `ปัจจุบัน ปัญหาสิ่งแวดล้อมเป็นเรื่องที่อยู่ใกล้ตัวเรามากกว่าที่คิด ไม่ว่าจะเป็นอากาศที่ร้อนขึ้น ฝนที่ตกไม่เป็นฤดูกาล หรือปริมาณขยะที่เพิ่มขึ้นอย่างเห็นได้ชัด ปัญหาเหล่านี้ไม่ได้ส่งผลเฉพาะต่อธรรมชาติเท่านั้น แต่ยังส่งผลต่อคุณภาพชีวิตของมนุษย์โดยตรงอีกด้วย 

หนึ่งในปัญหาสำคัญคือภาวะโลกร้อน ซึ่งเกิดจากการปล่อยก๊าซเรือนกระจกจากกิจกรรมของมนุษย์ เช่น การใช้รถยนต์ การผลิตไฟฟ้า และการตัดไม้ทำลายป่า ผลที่ตามมาคืออุณหภูมิโลกสูงขึ้น น้ำแข็งขั้วโลกละลาย และระดับน้ำทะเลเพิ่มสูงขึ้น สิ่งเหล่านี้อาจนำไปสู่ภัยธรรมชาติที่รุนแรงมากขึ้น เช่น น้ำท่วมและพายุ 

อย่างไรก็ตาม การแก้ไขปัญหาสิ่งแวดล้อมไม่ใช่เรื่องไกลตัว ทุกคนสามารถมีส่วนร่วมได้จากการกระทำเล็กๆ ในชีวิตประจำวัน เช่น ลดการใช้พลาสติก แยกขยะ ใช้ถุงผ้าแทนถุงพลาสติก หรือประหยัดพลังงานด้วยการปิดไฟเมื่อไม่ใช้งาน แม้การกระทำเหล่านี้จะดูเล็กน้อย แต่หากทุกคนช่วยกัน ก็สามารถสร้างการเปลี่ยนแปลงที่ยิ่งใหญ่ได้ การดูแลสิ่งแวดล้อมคือการดูแลอนาคตของเราเอง หากเราเริ่มใส่ใจตั้งแต่วันนี้ โลกก็จะยังคงเป็นบ้านที่น่าอยู่สำหรับคนรุ่นต่อไป`,
};

const ENGLISH_ARTICLE = {
  title: "Environmental Issues and Our Role in Protecting the Planet",
  content: `Environmental problems have become an important issue in today’s world. People around the globe are experiencing changes such as hotter weather, rising sea levels, and an increasing amount of waste. These issues affect not only the natural environment but also human health and daily life.

One of the main causes of environmental damage is human activity. The heavy use of fossil fuels for transportation and electricity releases harmful gases into the atmosphere. In addition, deforestation reduces the number of trees that absorb carbon dioxide, making climate change worse. As a result, extreme weather events such as floods, heatwaves, and storms are becoming more frequent.

Despite the seriousness of these problems, individuals can still help protect the environment through simple actions. Reducing plastic consumption, recycling, and choosing reusable products can significantly decrease waste. Saving energy by turning off unused appliances and using public transportation are also effective ways to reduce environmental impact.

Education and awareness play a key role in solving environmental problems. When people understand how their actions affect the planet, they are more likely to adopt eco-friendly habits. Small changes in daily life, when practiced by many people, can lead to meaningful improvement.

Protecting the environment is not only the responsibility of governments and organizations but also of individuals. By making responsible choices today, we can help preserve the Earth and create a healthier future for the next generation.`,
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2.5 rounded-2xl shadow-lg shadow-emerald-200">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-none">EcoVoice</h1>
              <p className="text-xs font-medium text-emerald-600 mt-1 uppercase tracking-tighter">AI-Powered Awareness</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors">Insights</a>
            <a href="#" className="text-sm font-semibold text-slate-500 hover:text-emerald-600 transition-colors">Resources</a>
            <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
              Get Involved
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
        {/* Hero Section */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Listen to the <span className="text-emerald-600">Earth's Story</span>
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed mb-8">
            Explore our curated articles on environmental sustainability. Use our AI-powered narration to listen to these insights in multiple languages.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
             <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-full text-emerald-700 text-sm font-medium">
               <Wind className="w-4 h-4" /> Clean Energy
             </div>
             <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full text-blue-700 text-sm font-medium">
               <Leaf className="w-4 h-4" /> Eco Habits
             </div>
             <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-full text-amber-700 text-sm font-medium">
               <Info className="w-4 h-4" /> Awareness
             </div>
          </div>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <ArticleCard 
            title={THAI_ARTICLE.title}
            content={THAI_ARTICLE.content}
            lang="th"
            voice="Kore"
          />
          <ArticleCard 
            title={ENGLISH_ARTICLE.title}
            content={ENGLISH_ARTICLE.content}
            lang="en"
            voice="Puck"
          />
        </div>

        {/* Tips Section */}
        <section className="mt-24 p-8 md:p-12 bg-emerald-900 rounded-[3rem] text-white overflow-hidden relative">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h3 className="text-3xl font-bold mb-6">Small Steps, Big Impact</h3>
              <ul className="space-y-4 text-emerald-100 text-lg">
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-xs font-bold shrink-0 mt-1">1</div>
                  <span>Reduce your plastic footprint by carrying a reusable water bottle.</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-xs font-bold shrink-0 mt-1">2</div>
                  <span>Switch to energy-efficient LED bulbs to save electricity.</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-xs font-bold shrink-0 mt-1">3</div>
                  <span>Compost organic waste to enrich the soil and reduce landfill usage.</span>
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/3">
              <img 
                src="https://picsum.photos/seed/environment/600/400" 
                alt="Nature" 
                className="rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-emerald-800"
              />
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-emerald-800/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-emerald-800/30 rounded-full blur-3xl"></div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 py-16 text-slate-400">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
               <div className="flex items-center gap-3 mb-6">
                <Leaf className="w-8 h-8 text-emerald-500" />
                <span className="text-2xl font-bold text-white">EcoVoice</span>
              </div>
              <p className="max-w-md text-lg leading-relaxed">
                Empowering individuals through knowledge and technology. Our mission is to make environmental awareness accessible to everyone, everywhere.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Explore</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-white transition-colors">Our Mission</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Daily Tips</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Articles</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Legal</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <p>© 2024 EcoVoice Project. All rights reserved.</p>
            <p>Generated with Gemini 2.5 AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
