function Thumbnail(Props){
    return(
        <div className="thumbnail">
            <img src={Props.img}></img>
            <h3>{Props.title}</h3>
            <p>{Props.channel}</p>
        </div>
    );
}

export default Thumbnail