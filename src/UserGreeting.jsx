import PropTypes, { bool, string } from 'prop-types'

function UserGreeting({isLoggedIn = false, userName = 'Guest'}) {

    const welcomeMessage = <h2 className="welcome-msg">Welcome {userName} </h2>

    const loginPrompt = <h2 className="login-prompt">Please log in to continue</h2>


    return (
        isLoggedIn ?  welcomeMessage : loginPrompt
                            
    )
}

UserGreeting.proptypes = {
    isLoggedIn: PropTypes.bool,
    userName: PropTypes.string,
}

export default UserGreeting