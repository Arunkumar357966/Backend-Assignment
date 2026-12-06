function UserLogin({User}){ 
    return(
        <div>
            <h2>
                {User.isLoggedIn
                    ? "Welcome back!"
                    : "Please login"}
            </h2>
        </div>
    )
}
export default UserLogin