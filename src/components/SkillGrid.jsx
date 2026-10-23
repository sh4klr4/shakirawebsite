import React from 'react';
import { motion } from 'framer-motion';
import '../pages/pagescss/InfoPage.css';

// --- BILD IMPORTE ---
import Unity from '../assets/images/skilllogo/unity.png';
import Blender from '../assets/images/skilllogo/Blender.png';
import Csharp from '../assets/images/skilllogo/Csharp.png';
import Adobe from '../assets/images/skilllogo/adobe.png';
import css from '../assets/images/skilllogo/css.png';
import Figma from '../assets/images/skilllogo/Figma.png';
import HTML from '../assets/images/skilllogo/HTML.png';
import Java from '../assets/images/skilllogo/Java.png';
import JavaScript from '../assets/images/skilllogo/JavaScript.png';
import Github from '../assets/images/skilllogo/github.png';
import VisualStudio from '../assets/images/skilllogo/visualstudio.png';
import Python from '../assets/images/skilllogo/Python.png';
import ReactLogo from '../assets/images/skilllogo/React.png';
import Unreal from '../assets/images/skilllogo/unreal.svg';
import Rive from '../assets/images/skilllogo/Rive.png';
import ComfyUI from '../assets/images/skilllogo/ComfyUI.svg';

const SkillGrid = () => {
  
  const skills = [
    { name: 'Github', img: Github },
    { name: 'Figma', img: Figma },
    { name: 'VisualStudio', img: VisualStudio },
    { name: 'Java', img: Java },
    { name: 'Csharp', img: Csharp },
    { name: 'ComfyUI', img: ComfyUI },
    { name: 'Rive', img: Rive },
    { name: 'Unreal', img: Unreal },
    { name: 'Unity', img: Unity },
    { name: 'Blender', img: Blender },
    { name: 'Adobe', img: Adobe },
    { name: 'Python', img: Python },
    { name: 'React', img: ReactLogo },
    { name: 'HTML', img: HTML },
    { name: 'JavaScript', img: JavaScript },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <motion.div 
      className="skill-grid-container"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {skills.map((skill, index) => (
        <motion.div 
          key={index} 
          className="skill-item-wrapper"
          variants={itemVariants}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
        >
          <img 
            src={skill.img} 
            alt={skill.name} 
            title={skill.name} 
            className={`skill-icon ${
              skill.name === 'Figma' ? 'figma-icon' : ''
            } ${
              skill.name === 'ComfyUI' ? 'comfyui-icon' : ''
            }`}
            decoding="async"
          />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default SkillGrid;