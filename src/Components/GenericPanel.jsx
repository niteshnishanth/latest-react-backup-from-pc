    import { get } from 'jquery';
import React from 'react'

    function GenericPanel({structureData,setStructureData,setSidePanel,sidePanel,navCategory,setNavCategory}) {
        const getFirstLevelKeys = (structureData, category) => {
        if(sidePanel==='Gallery')
        {
            return structureData?.[0].categories?.Gallery||[]
        }
        if(sidePanel==="Events"||sidePanel==='Deals'){
            if(sidePanel==='Deals')
            {
                const obj=structureData?.[0].categories?.Deals;
                if(obj)
                    return obj
                else
                    return []
            }
            
            const obj = structureData?.[0]?.categories?.Events;
            if(obj){
                return obj
            }
            else{
                return []
            }
        }
        const obj = structureData?.[0]?.categories?.[category];
        return obj ? Object.keys(obj) : [];
        };
        const result=getFirstLevelKeys(structureData, sidePanel);
        console.log('result is ',result)

    return ( 
        <div className='col-3'>
                <strong>BROWSE BY CATEGORY</strong>
                <hr style={{height:'2px', backgroundColor:'black'}}/>
                {result.map(rs=>{return(
                <div className={`accordion${rs}`} id={`accordion-${rs}`}>
                <div className={`accordion-item-${rs}`}>
                    <h2 className={`accordion-header-${rs}`} id={`header-${rs}`}>
                    <button className={`accordion-button-${rs}`} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    {}
                    </button>
                    </h2>
                    <div id={`collapseOne-${rs}`} className="accordion-collapse collapse show" aria-labelledby={`headingOne-${rs}`} data-bs-parent="#accordionExample">
                    <div className={`accordion-body-${rs}`}>
                        <ul className='no-underline'>
                            <li><a href='' onClick={(e)=>{e.preventDefault()}}>Baby Sitting</a></li>
                            <li><a href='' onClick={(e)=>{e.preventDefault()}}>Computers</a></li>
                            <li><a href='' onClick={(e)=>{e.preventDefault()}}>Electronics</a></li>
                        </ul>
                    </div>
                    </div>
                </div>
            </div>
            )})}
        </div>
    )
    }
    export default GenericPanel