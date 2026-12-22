import React from 'react';
import './pagescss/UIUXPage.css';
import PhysioComponent from '../components/PhysioComponent';
import TamaGoComponent from '../components/TamaGoComponent';
import { BlurFadeWrapper } from '../components/TextAnimation';
import BMWComponent from '../components/BMW';


const UIUXPage = () => {
    return (
    <div>
      <div className="hero-section">
        <BlurFadeWrapper className='description-lt'>
          Good design is simple yet engaging. <br/>
          Balancing self-explanatory functions<br/>
          with immersive storytelling <br/>
          to not only attract users, <br/>
          but also compel them stay. <br/>
          This is how I want to shape <br/>
          the user experience.
        </BlurFadeWrapper>

        <BlurFadeWrapper className='description-caption-lbt'>
          [Website UI designed in Figma]
        </BlurFadeWrapper>
      </div>
        <BMWComponent/>
        <PhysioComponent/>
        <TamaGoComponent/>
    </div>
  );
};
export default UIUXPage;