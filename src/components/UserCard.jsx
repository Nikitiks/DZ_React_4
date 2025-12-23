
export default function UserCard({name,age,avatar}){
  const cardStyle = {
    maxWidth: '300px',
    margin: '20px auto',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
    backgroundColor: '#f9f9f9',
    fontFamily: 'Arial, sans-serif',
  };

  const avatarStyle = {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #ccc',
    marginBottom: '15px',
  };

  const nameStyle = {
    margin: '10px 0',
    color: '#333',
    fontSize: '20px',
  };

  const ageStyle = {
    color: '#666',
    fontSize: '16px',
  };


    return(
    <div style={cardStyle}>
        <img style={avatarStyle}  src={avatar} alt="avatar"/>
        <h2 style={nameStyle}>Name: {name}</h2>
        <p style={ageStyle}>Age: {age}</p>
    </div>
    )
}


