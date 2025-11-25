import React from 'react'

function SidePanelClassifieds({category,setCategory,events,setEvents,counts}) {
        const getCount = (label) => {
       return counts && counts[label] !== undefined ? counts[label] : 0;
    }
    console.log('SidePanelClassifieds',getCount['Computers'])
  return (
    <div className='col-4'>
            <strong>BROWSE BY CATEGORY</strong>
            <hr style={{height:'2px', backgroundColor:'black'}}/>
            <div class="accordion" id="accordionExample">
            <div class="accordion-item">
                <h2 class="accordion-header" id="headingOne">
                <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    General
                </button>
                </h2>
                <div id="collapseOne" class="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                    <ul className='no-underline'>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>BabySitting</a></li>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>Computers</a></li>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>Electronics</a></li>
                    </ul>
                </div>
                </div>
            </div>
            <div class="accordion-item">
                <h2 class="accordion-header" id="headingTwo">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    Jobs
                </button>
                </h2>
                <div id="collapseTwo" class="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                    <ul className='no-underline'>
                    <li><a href='' onClick={(e)=>{e.preventDefault()}}>Accounting</a></li>
                    <li><a href='' onClick={(e)=>{e.preventDefault()}}>Software</a></li>
                    <li><a href=''onClick={(e)=>{e.preventDefault()}}>Hr&Recruting</a></li>
                    <li><a href='' onClick={(e)=>{e.preventDefault()}}>Sales</a></li>
                    </ul>
                </div>
                </div>
            </div>
            <div class="accordion-item">
                <h2 class="accordion-header" id="headingThree">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    Autos
                </button>
                </h2>
                <div id="collapseThree" class="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                    <ul className='no-underline'>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>Passenger Cars</a></li>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>Trucks</a></li>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>SUV</a></li>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>Motorcycle</a></li>
                    </ul>
                               
                </div>
                </div>
            </div>
            <div class="accordion-item">
                <h2 class="accordion-header" id="headingFour">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseFour">
                    Real Estate
                </button>
                </h2>
                <div id="collapseFour" class="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                    <ul className='no-underline'>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>Apartments</a></li>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>Condominiums</a></li>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>Townhouses</a></li>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>Single Family Homes</a></li>
                        
                    </ul>
                </div>
                </div>
            </div>
            <div class="accordion-item">
                <h2 class="accordion-header" id="headingFive">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                    Roommates
                </button>
                </h2>
                <div id="collapseFive" class="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                    <ul className='no-underline'>
                        <li><a href='' onClick={(e)=>{e.preventDefault()}}>Lease Transfers</a></li>
                        <li><a href=''onClick={(e)=>{e.preventDefault()}}>Wanted Roommate</a></li>
                    </ul>
                </div>
                </div>
            </div>
            </div>
    </div>
  )
}

export default SidePanelClassifieds