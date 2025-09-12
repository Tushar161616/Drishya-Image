import React from "react";

const ImageGallery = ({showimg}) => {


    return(
        <div className="gallery" style={{marginTop:"80px"}}>
            {
                showimg.map((item)=>(
                    <img key={item.id} src={item.urls.small_s3} alt={item.alt_description}></img>
                ))
            }

        </div>
    )
}

export default ImageGallery;