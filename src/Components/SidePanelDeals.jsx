import React from 'react'

function SidePanelDeals({category,setCategory,events,setEvents,counts}) {
        const getCount = (label) => {
       return counts && counts[label] !== undefined ? counts[label] : 0;
    }
  return (
    <div className='col-4'>
            <strong>BROWSE BY CATEGORY</strong>
            <div class="accordion" id="accordionExample">
                <div class="accordion-item">
                    <h2 class="accordion-header" id="headingOne">
                    <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    Deals
                    </button>
                    </h2>
                <div id="collapseOne" class="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                    <div class="accordion-body">
                        <ul className='no-underline'>
                            <li><a href='#' onClick={(e)=>{e.preventDefault()}}>Dining & Grocery</a></li>
                            <li><a href='#'onClick={(e)=>{e.preventDefault()}}>Fashion</a></li>
                            <li><a href='#' onClick={(e)=>{e.preventDefault()}}>Computer Training</a></li>
                        </ul>
                    </div>
                </div>
            </div>
    </div>
    </div>
  )
}

export default SidePanelDeals