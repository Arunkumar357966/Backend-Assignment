import UserLogin from './components/UserLogin';
import WeatherDisplay from './components/WeatherDisplay'
function App(){ 
     const weather={
        city : "Thanjauvr",
        temp : 30
    }
        const User={ 
            name : "Manu",
            isLoggedIn: true
    }
    return (             
        <UserLogin User={User}/>       
        //<WeatherDisplay weather={weather}/>                                                                                                                                                                           
    );
}
export default App