import Header from "./components/Header";
// import Sidebar from "./components/Sidebar";
import Subscriptions from "./components/Subscriptions";
import logo1 from './assets/mrbeast.png'
import logo2 from './assets/netflix.jpeg'
import logo3 from './assets/Karikku.png'
import logo4 from './assets/Tseries.jpg'
import logo5 from './assets/Cocomelon.jpg'
import Genre from "./components/Genre"; 
import Thumbnail from "./components/Thumbnail";
import tm1 from './assets/mrbeasttm.jpeg';
import tm2 from './assets/foodtm.webp';
import tm3 from './assets/karikkutm.jpg';
import tm4 from './assets/karrikutm2.jpg';
import tm5 from './assets/st.jpeg'

function App(){
  return(
    <div>
      <Header></Header>
      <div className="main">
      <Subscriptions text="MrBeast"
       logo={logo1}></Subscriptions>
       <Subscriptions text="Netflix"
       logo={logo2}></Subscriptions>
       <Subscriptions text="Karikku"
       logo={logo3}></Subscriptions>
       <Subscriptions text="Tseries"
       logo={logo4}></Subscriptions>
       <Subscriptions text="Cocomelon"
       logo={logo5}></Subscriptions>
      </div>
      <div className="genres">
        <Genre text="All"></Genre>
        <Genre text="Music"></Genre>
        <Genre text="Comedy"></Genre>
        <Genre text="Sports"></Genre>
        <Genre text="Gaming"></Genre>
        <Genre text="News"></Genre>
      </div>

      <div className="thumb">
        <Thumbnail img={tm1} title="Mr Beast Challenge" channel="Mr Beast" ></Thumbnail>
        <Thumbnail img={tm2} title="Mr Beast Food Challenge" channel="Mr Beast" ></Thumbnail>
        <Thumbnail img={tm3} title="Smile Please" channel="Karikku" ></Thumbnail>
        <Thumbnail img={tm4} title="Babu Namboodiri Anthem" channel="Karikku" ></Thumbnail>
        <Thumbnail img={tm5} title="Stranger things trailer S4" channel="Netflix" ></Thumbnail>
      </div>
      
    </div>
  );
}

export default App