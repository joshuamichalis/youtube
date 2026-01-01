function Subscriptions(Props){
    return(
        <div className="subscriptions">
            <img src={Props.logo}></img>
            <p>{Props.text}</p>
        </div>
    );
}

export default Subscriptions