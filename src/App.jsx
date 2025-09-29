import { Suspense } from 'react'
import './App.css'
import DaisyNav from './Components/DaisyNav/DaisyNav'
import NavBar from './Components/NavBar/NavBar'
import PricingOptions from './Components/PricingOption/PricingOptions'
import ResultsChart from './Components/ResultsChart/ResultsChart'
import axios from 'axios'
import MarksChart from './MarksChart/MarksChart'

const pricingPromise =fetch('pricingData.json').then(res => res.json());
const marksPromise =axios.get('marksData.json');
function App() {
  

  return (
    <>
    
    <header>
      <NavBar></NavBar>
      {/* <DaisyNav></DaisyNav> */}
    </header>
      <main>
         <Suspense fallback={<span className="loading loading-spinner text-success"></span>}>
          <PricingOptions pricingPromise={pricingPromise}>
         </PricingOptions>
         </Suspense>
          <Suspense fallback={<span className="loading loading-spinner text-success"></span>}>
          <MarksChart marksPromise={marksPromise}></MarksChart>
          </Suspense>
         <ResultsChart></ResultsChart>
      </main>
        
  </>
  )
}

export default App
