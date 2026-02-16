import { useState } from "react";
import type { LessonResponse } from "../types";
import { api } from "../api/api";
import "./style.css";

function Lessonalyzer() {
  const [lessonNumber, setLessonNumber] = useState<string>("");
  const [lessonText, setLessonText] = useState<string>("");
  const [hasLesson, setHasLesson] = useState<boolean>(false);
  const [showPrivateImage, setShowPrivateImage] = useState<boolean>(false);

  const fetchLesson = async () => {
    for (let i = 0; i < 10; i++) {
      const delayMs = 15 * (i + 1); // aumenta el timeout en cada iteración
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      try {
        const response = await api.get<LessonResponse>("/");
        const wisdom = response.data.wisdom;
        // cambiar "NUMBER. TEXT" formato
        const donde_esta_el_numero = wisdom.indexOf(". ");
        if (donde_esta_el_numero !== -1) {
          setLessonNumber(wisdom.substring(0, donde_esta_el_numero));
          setLessonText(wisdom.substring(donde_esta_el_numero + 2));
        } else {
          setLessonNumber("");
          setLessonText(wisdom);

        }
        setHasLesson(true);
      } catch (error) {
        console.error("No funciona la api:", error);
      }
  };
}

  const handleButtonClick = () => {
    fetchLesson();
  };

  return (
    <div className="main">
      <div className="main-container">
        <div className="solar-opposites-header">
          <img className="header-img" src="/img/header-image.png" alt="Welcome to my web-site for The Solar Opposites." />
        </div>

        <div className="content-flex-container">
          {/* La cosa amarilla */}
          <div style={{ marginBottom: "5px", width: "100%" }}>
            <div className="caution-rule" style={{ height: "6px", width: "100%", background: "repeating-linear-gradient(45deg, rgb(255, 255, 0), rgb(255, 255, 0) 15px, rgb(0, 0, 0) 15px, rgb(0, 0, 0) 30px)" }}>&nbsp;</div>
          </div>

          <div className="content-inner-flex-container">
            {/* El boton grande */}
            <div className="button-flex-container" onClick={handleButtonClick} style={{ flexGrow: 1 }}>
              <img className="button-img-mobile" src="/img/button-mobile.png" alt="Lesson button." />
              <img className="button-img-desktop" src="/img/button-desktop.png" alt="Lesson button." />

              <div className="lesson-prompt" style={{ display: hasLesson ? "none" : undefined }}>
                <h1>Click Here</h1>
                <h2>To learn your lesson</h2>
              </div>

              <div className="click-alerts" style={{ display: hasLesson ? "none" : undefined }}>
                <h2>click here first</h2>
                <h2>click here first</h2>
                <h2>click here first</h2>
                <h2>click here first</h2>
              </div>

              <div className="lesson-number" style={{ display: hasLesson ? "initial" : "none" }}> Lesson #{lessonNumber}</div>
              <div className="lesson-text" style={{ display: hasLesson ? "initial" : "none" }}>{lessonText}</div>

              <div className="socials-container" style={{ display: hasLesson ? "flex" : "none" }} onClick={(e) => e.stopPropagation()}>
                <img className="share-with-friends-1" src="/img/share-with-friends.png" alt="share with your human friends" />
                <a href="https://facebook.com" target="_blank" >
                  <img src="/img/fb-logo.png" alt="Share to Facebook." />
                </a>
                <a href="https://twitter.com" target="_blank" >
                  <img src="/img/twitter-logo.png" alt="Share to Twitter." />
                </a>
                <img className="share-with-friends-2" src="/img/share-with-friends.png" alt="share with your human friends" />
              </div>
            </div>

            {/* La cosa amarilla pero abajo*/}
            <div className="bottom-caution-rule" style={{ marginTop: "5px", width: "100%" }}>
              <div className="caution-rule" style={{ height: "6px", width: "100%", background: "repeating-linear-gradient(45deg, rgb(255, 255, 0), rgb(255, 255, 0) 15px, rgb(0, 0, 0) 15px, rgb(0, 0, 0) 30px)" }}>&nbsp;</div>
            </div>

            {/* Korvo */}
            <div className="korvo-ad-flex-container">
              <img className="car-flash-mobile" src="/img/korvo-ad-car-flash-mobile.png" alt="Buy Korvo's Car!*" />
              <img className="car-flash-desktop" src="/img/korvo-ad-car-flash-desktop.png" alt="Buy Korvo's Car!*" />
              <img className="arrow-1 arrow" src="/img/rainbow-arrow.gif" alt="->" />
              <img className="arrow mobile" src="/img/rainbow-arrow.gif" alt="->" />
              <img className="arrow mobile" src="/img/rainbow-arrow.gif" alt="->" />
              <img className="auction-listing-mobile" src="/img/car-sold-mobile.png" alt="Sold!" />
              <img className="auction-listing-desktop" src="/img/car-sold-desktop.png" alt="Sold!" />
            </div>

            {/* link privado */}
            <div className="private-link-container">
              <div className="private-link-object">
                <div className="private-link-text"> Private Link: </div>
                <a className="private-link-lost-image" href="#" onClick={(e) => { e.preventDefault(); setShowPrivateImage(true); }}>
                  <img className="lost-img-thumb" src="/img/broken-image-icon.png" alt="Image not found." />
                  <div className="private-link-url"> photo_20201208_235917.jpeg </div>
                </a>
              </div>
              {showPrivateImage && (
                <div className="private-image-container" onClick={() => setShowPrivateImage(false)}>
                  <img className="private-pupa" src="/img/pupa-private-image.jpg" alt="The Solar Opposites family." />
                  <div className="image-closer" onClick={() => setShowPrivateImage(false)}>X</div>
                </div>
              )}
            </div>

            {/* Lo de los creditos */}
            <div className="web-design-expert-container">
              <img className="fam-headshot" src="/img/fam-photo.png" alt="The Solar Opposites family." />
              <p className="web-design-credits"> * THIS SITE DESIGNED BY THE SOLAR OPPOSITES </p>
            </div>
          </div>

          {/* Pupa coin */}
          <div className="pupa-coin-container">
            <img className="bad-gateway" src="/img/bad-gateway.png" alt="Error 420 bad gateway" />
            <img className="alert-emoji" src="/img/emoji.png" alt="Alert emoji" />
            <img className="accepting-pupa-coin-mobile" src="/img/pupa-coin-mobile.gif" alt="Now accepting pupa coin" />
            <img className="accepting-pupa-coin-desktop" src="/img/pupa-coin-desktop.gif" alt="Now accepting pupa coin" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="compliance-container">
        <a href="https://www.hulu.com/terms" target="_blank"> Terms of Service </a>
        <a href="https://www.hulu.com/privacy" target="_blank"> Privacy Policy </a>
        <a href="https://www.hulu.com/ca-privacy-rights" target="_blank"> Your California Privacy Rights </a>
        <a href="https://info.evidon.com/pub_info/3920?v=1&nt=0&nw=false" target="_blank"> About Ads </a>
      </div>

      <div className="fire-container">&nbsp;</div>
    </div>
  );
}

export default Lessonalyzer;
