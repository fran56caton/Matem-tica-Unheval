import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const slides = [
  {
    id: 1,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/646526020_122101878627213890_8416953622465299128_n.jpg?stp=dst-jpg_tt6&cstp=mx1280x575&ctp=s1280x575&_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=jrocKBHsZ-IQ7kNvwHjTFqf&_nc_oc=Adrm4qTUQ0-2KTck2BKGxmRCZdhSoEzj0GtsKvEnel6a50oN5M_3yD7ICSLaA7mrF_tgOMeAQqIPOfDTxMa1BVJh&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=SjigosILkFD7ovvouI6gVg&_nc_ss=7b2a8&oh=00_AQAMDHSBmesV-KZVdYY0EFCDIp4IUS4CwTGHpfD2a0in7Q&oe=6A4E348B",
    title: "Deporte y Comunidad",
  },
  {
    id: 2,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/646346834_122101878723213890_4963322209749567768_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x719&ctp=s1600x719&_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=-4lCZsINN2gQ7kNvwFK4_iH&_nc_oc=Adp1EDCV7JHQe6WYbNaIHUPCAtIEJHxHCZMkz_EJs1MaQBpuP3AsuyLTE61z08JG9ncs5SNQ3pcgr42D00lAEbR9&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=iiMm9NVAIllRDnRyE9VX8g&_nc_ss=7b2a8&oh=00_AQBjvKeeG4i80pYfdAR24-WLjm7ppfgO_qBDZbGSR5cuFg&oe=6A4E30B8",
    title: "Estudiantes en Acción",
  },
  {
    id: 3,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/645288690_122101634943213890_5934325580144690217_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x1200&ctp=s1600x1200&_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_ohc=pNXuNI04-NMQ7kNvwFi2n9S&_nc_oc=Adr3GIThEeYoYnSRX9bk-V_tvcfNxzci-m5gRfpPJjd8DVJBKYLMiGoaj7E6ZI7qMsEz5QZ2WVB5MglnQJ9yIYqv&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=Sifi2s-dNSuclGwWIEEAmw&_nc_ss=7b2a8&oh=00_AQC67uOO31VyZujHEmOaCSeFwI0E8hF5ohBZ23wYeO1ifQ&oe=6A4E4E4F",
    title: "Vida Estudiantil",
  },
  {
    id: 4,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/648635227_122099010351213890_8011494025660083363_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx3053x1373&ctp=s3053x1373&_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=sKbdfSvytIYQ7kNvwFdPJkp&_nc_oc=Adq4pCo9SePZ8r5N2hF38GC1bPtwJcNrSTFICxcvH1Eis0eMA33FNbq84TViqH0SBjXIQ69M_GLp8QD8Roy3wLIq&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=4G3ILFnldK_fH5ZRmmU-hg&_nc_ss=7b2a8&oh=00_AQCBypUCrNRb_U6IweI9La1A7Ogv4ed1PxeLJWyLMrPV7A&oe=6A4E4719",
    title: "Eventos Institucionales",
  },
  {
    id: 5,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/647159509_122099012955213890_2189284449499129773_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx3053x1373&ctp=s3053x1373&_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=UBg1IhnEqJwQ7kNvwH8SFWM&_nc_oc=AdpHM1yqGChR4QJLQi96PSzFV13pKAqSdGX-55u4tDfOWWXIhh4Z0piDjeWAf1wVlhMAh9vfj5ruvDWUQdGE6N7A&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=KOrkXduDz5KUqZ54KH0q6w&_nc_ss=7b2a8&oh=00_AQB5D6nSVTV_5JTQLj0dQ0BW4y69JONEyVrhiZb5y1Z_cA&oe=6A4E4C06",
    title: "Compartir Estudiantil",
  },
  {
    id: 6,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/647713102_122099013843213890_2612074543118015879_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx3053x1373&ctp=s3053x1373&_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=tmS_GjRzunUQ7kNvwH2erGF&_nc_oc=AdoxcvfO8eG7OXWtT1WzlHYaY19aG2ekgfakCFXVvvbomMJXM5uAPEA8kgGz9kFZOffZ8_Ogxo4YJOIJ1dA-Nror&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=97eiklXN0NQqBlxhG-QsUA&_nc_ss=7b2a8&oh=00_AQDSYypndp3zI7w3UZOXiBS_GWQRCY5lzNIWnsYAzzduSg&oe=6A4E4320",
    title: "Nuestra Facultad",
  },
  {
    id: 7,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/646153524_122099002563213890_4779262908111017635_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=-ehBHlEwgowQ7kNvwHdzFNI&_nc_oc=AdpCpvLdaFuZpOWrZEzFuuUlqx35Q-L7AtWbH8d_1dci7kwttumFxmNIfrxDU3D-_Ct-Oef8I5POir8b2v1pKkOq&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=9AhITDy-LUGk6vVOZOsYgw&_nc_ss=7b2a8&oh=00_AQB3IXD6T0M_6UNvSqakBxmtEzyTAzoJp4Qxv3fQjLkADQ&oe=6A4E3E07",
    title: "Momentos Especiales",
  },
  {
    id: 8,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/643369515_122094432063213890_3605631517356144217_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=68srojn5QCkQ7kNvwF7ObTQ&_nc_oc=Adpm0kEaR4eWrcBKQ8e0p0En1h_nKadPjmdBf5tou7C_ZpZIWXy7gws0XMPP7EepRnZh4kEtbdrGNnTstQaq8ERX&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=ZXM4d1ZImUk8kz3w1hxk4g&_nc_ss=7b2a8&oh=00_AQBGoWrLCmMxYfvJqL9sWBkubHStC44DP95PWg_qkGCwMg&oe=6A4E3A74",
    title: "Actividades Académicas",
  },
  {
    id: 9,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/643800652_122094431793213890_7869688438736410521_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x1197&ctp=s1600x1197&_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=Xabuitu6aB0Q7kNvwHl71H-&_nc_oc=AdobO9Ii636T2B0OiLK5xV3VHUZqU8ZuRK5a9L0iW0MpUyT3kWbikfKCiyCtiC19UqodCXnJV4eTYevtL0otzeVm&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=3q4ktvFiP2yzL0o7g2R7cQ&_nc_ss=7b2a8&oh=00_AQBiMROJFkeUS83c1YWDbOe_9UKS8bD0tAYsPfWOF4WZkg&oe=6A4E52F8",
    title: "Presentaciones y Exposiciones",
  },
  {
    id: 10,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/644542878_122094431289213890_75652851861010895_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x1204&ctp=s1600x1204&_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=RrdjGJm6hxcQ7kNvwFXhNlW&_nc_oc=AdpdmjwFWCAvwlU0-lGLfyBNnb7dTzCX6VSlprCEWBr-IrHD8zglyBzmdglmRxOGLYR_Oq9c0SCWxKWLRBF9L9qk&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=QAT6EpKnpY_LyQyUPYXNcQ&_nc_ss=7b2a8&oh=00_AQCkPipYAKUqLFslvoLH-TURs6Z6QYyy60nFxObyEyar9A&oe=6A4E4B7F",
    title: "Trabajo en Equipo",
  },
  {
    id: 11,
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/642894033_122094431073213890_3600068506294312501_n.jpg?stp=dst-jpg_tt6&cstp=mx1156x868&ctp=s1156x868&_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_ohc=w2n4TOFFko0Q7kNvwEMtsrd&_nc_oc=AdpTucY7bGSKecNccrkpVmn32fLssd0I4XNX-lGJNzuwp1_oayKcXlxiuyyeHboc1n7xCjvbfIyM_QX9DSUTOukQ&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=j1j7yxrEZDGR9rFf39SCIQ&_nc_ss=7b2a8&oh=00_AQB_16NDXxa69jt89vXrS5E8zf8h4ywfb7BPUtHwDx_bZQ&oe=6A4E34E5",
    title: "Dedicación y Esfuerzo",
  },
  {
    id: 12,
    image: "/1996.jpg",
    title: "Promoción 1996",
  },
  {
    id: 13,
    image: "/1998.jpg",
    title: "Promoción 1998",
  },
  {
    id: 14,
    image: "/1999.jpg",
    title: "Promoción 1999",
  },
  {
    id: 15,
    image: "/2006.jpg",
    title: "Promoción 2006",
  },
  {
    id: 16,
    image: "/2021.jpg",
    title: "Promoción 2021",
  },
  {
    id: 17,
    image: "/2024.jpg",
    title: "Promoción 2024",
  },
  {
    id: 18,
    image: "/2025.jpg",
    title: "Promoción 2025",
  }
];

export function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const getPosition = (index: number) => {
    const diff = (index - currentIndex + slides.length) % slides.length;
    if (diff === 0) return 'center';
    if (diff === 1) return 'right';
    if (diff === slides.length - 1) return 'left';
    if (diff === 2) return 'hidden-right';
    if (diff === slides.length - 2) return 'hidden-left';
    return 'hidden';
  };

  return (
    <section 
      className="relative w-full overflow-hidden bg-white py-12 md:py-20 group"
    >
      {/* Top Blue Background */}
      <div className="absolute top-0 left-0 w-full h-[65%] bg-[#00205B] z-0">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:24px_24px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-[100vw] mx-auto h-[400px] md:h-[600px] flex items-center justify-center mt-8">
        
        {slides.map((slide, index) => {
          const position = getPosition(index);
          
          let styles = "";
          if (position === 'center') {
            styles = "z-20 w-[85%] md:w-[65%] lg:w-[55%] opacity-100 scale-100 translate-x-0";
          } else if (position === 'left') {
            styles = "z-10 w-[60%] md:w-[45%] lg:w-[40%] opacity-50 scale-90 -translate-x-[65%] md:-translate-x-[75%] lg:-translate-x-[85%] cursor-pointer blur-[1px]";
          } else if (position === 'right') {
            styles = "z-10 w-[60%] md:w-[45%] lg:w-[40%] opacity-50 scale-90 translate-x-[65%] md:translate-x-[75%] lg:translate-x-[85%] cursor-pointer blur-[1px]";
          } else if (position === 'hidden-right') {
            styles = "z-0 w-[50%] opacity-0 scale-75 translate-x-[100%] pointer-events-none";
          } else if (position === 'hidden-left') {
            styles = "z-0 w-[50%] opacity-0 scale-75 -translate-x-[100%] pointer-events-none";
          } else {
            styles = "z-0 w-[50%] opacity-0 scale-75 translate-x-0 hidden pointer-events-none";
          }

          return (
            <div 
              key={slide.id}
              className={cn(
                "absolute h-[85%] transition-all duration-300 ease-in-out",
                styles
              )}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (position === 'left') prevSlide();
                if (position === 'right') nextSlide();
              }}
            >
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover shadow-2xl" />
              
              <div 
                className={cn(
                  "absolute bottom-0 left-0 w-full flex items-stretch bg-white border-b-4 border-[#00205B] shadow-2xl transition-all duration-300 transform",
                  position === 'center' ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-4 opacity-0 pointer-events-none"
                )}
              >
                <div className="flex-grow px-6 py-4 flex items-center justify-start">
                  <h3 className="text-xl md:text-2xl font-serif text-[#00205B] leading-tight text-left">{slide.title}</h3>
                </div>
                <button className="bg-[#990000] px-6 md:px-8 flex items-center justify-center text-white hover:bg-[#7a0000] transition-colors">
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>
            </div>
          );
        })}

        {/* Navigation Buttons */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            prevSlide();
          }}
          className="absolute left-2 md:left-12 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-white/50 hover:border-white flex items-center justify-center text-white hover:bg-white/10 transition-colors backdrop-blur-md shadow-lg cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            nextSlide();
          }}
          className="absolute right-2 md:right-12 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white flex items-center justify-center text-[#00205B] hover:bg-gray-100 transition-colors shadow-xl cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
        
      </div>
    </section>
  );
}
