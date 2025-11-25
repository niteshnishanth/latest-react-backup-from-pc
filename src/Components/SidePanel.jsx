import React from 'react'

function SidePanel({category,setCategory,events,setEvents,counts }) {
    const getCount = (label) => {
       return counts && counts[label] !== undefined ? counts[label] : 0;
    }
    console.log('SidePanel counts:', counts)
  return (          
                <div className='col-4'>
                <strong>BROWSE BY CATEGORY</strong>
            <div className="accordion" id="accordionExample">
                <div className="accordion-item">
                    <h2 className="accordion-header" id="headingOne">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    Listings
                    </button>
                    </h2>
                <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                    <div className="accordion-body">
                        <ul className='no-underline'>
                            <li><a href='#' onClick={(e)=>{e.preventDefault();}}>Beauty Parlours</a></li>
                            <li><a href='#' onClick={(e)=>{e.preventDefault();}}>Birthday Party</a></li>
                            <li><a href='#' onClick={(e)=>{e.preventDefault();}}>Child Learning Centers</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                Classifieds
                </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                    <div className="accordion-body">
                        <ul className='no-underline'>
                            <li><a href='#' onClick={(e)=>{e.preventDefault()}}>Baby Sitting </a></li>
                            <li><a href='#' onClick={(e)=>{e.preventDefault();}}>Computers</a></li>
                            <li><a href='#' onClick={(e)=>{e.preventDefault();}}>Electronics</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                Deals
                </button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                <div className="accordion-body">
                    <ul className='no-underline'>
                            <li><a href='#' onClick={(e)=>{e.preventDefault();}}>Dining & Grocery</a></li>
                            <li><a href='#' onClick={(e)=>{e.preventDefault();}}>Fashion </a></li>
                            <li><a href='#' onClick={(e)=>{e.preventDefault();}}>Spa & Salon</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
    <div className='row' style={{paddingTop:'15px',paddingLeft:'15px',paddingRight:'15px'}}>
        <strong>RECENT CLASSIFIEDS</strong>
        <hr style={{height:'2px', backgroundColor:'black'}}/>
        <div className='row' style={{lineHeight:'1'}}>
            <p style={{fontSize:'15px'}}>link to Classified</p>
            <p style={{fontSize:'12px'}}>location 1</p>
            <p style={{fontSize:'12px'}}>Date Range</p>
        </div>
             <hr style={{height:'1px', backgroundColor:'black'}}/>

    </div>
    </div>
  )
}

export default SidePanel