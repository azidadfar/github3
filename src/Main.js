import './Main.css'
import one from '../src/image/1.png';
import two from '../src/image/2.png';
import three from '../src/image/3.png';
import four from '../src//image/4.png';
import five from '../src/image/5.png'
import six from '../src/image/6.png'
function Main(){
    return(
        <div>
            <main>


                <div className="box">
                <img className='img-main' src={one}/>

                </div>
    <div className="box">
                    <img className='img-main' src={two}/>
                </div>
    <div className="box">
                    <img className='img-main' src={three}/>
                </div>
    <div className="box">
                    <img className='img-main' src={four}/>
                </div>
    <div className="box">
                    <img className='img-main' src={five}/>
                </div>
    <div className="box">
                    <img className='img-main' src={six}/>
                </div>

            </main>
        </div>
    )
}
export default Main;