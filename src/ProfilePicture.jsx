
function ProfilePicture() {
    const imgUrl = './src/assets/cat.png'

    const handleClick = (e) => console.log(e)

    return(
        <img onClick={handleClick} src={imgUrl} alt="A cat image" />
    )
}

export default ProfilePicture