function ChildComponent({count, userName}){
    return(
        <div>
            <h1>Component con</h1>
            <p>Số Lượng: {count} </p>
            <p>Tên người dùng: {userName} </p>
        </div>
    );

}
export default ChildComponent;