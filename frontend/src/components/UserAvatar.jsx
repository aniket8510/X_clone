
const UserAvatar = ({name,handle,size=40,isAI=false}) => {

    if(!name || !name.trim()) {
        const handle_initials= (handle || '?').trim().split('');
        const handle_initial= (handle_initials[0] || '?').toUpperCase() + (handle_initials[1] ? handle_initials[1].toUpperCase() : '');
        return ( 
            <div style= {{width: size, height: size, borderRadius: '50%' ,display: 'flex', flexShrink: '0', backgroundColor: isAI? '#0F1419': '#1D9BF0',justifyContent: 'center', alignItems: 'center', color: '#FFFFFF',fontWeight: 'bold' }}>
                {handle_initial} 
            </div>
        );
    }
    const split_name = name.trim().split(/\s+/);
    
    if(split_name.length==1) {
        const first_inital= split_name[0].split('')[0].toUpperCase();
        return (
            <div style= {{width: size, height: size, borderRadius: '50%' ,display: 'flex', flexShrink: '0', backgroundColor: isAI? '#0F1419': '#1D9BF0',justifyContent: 'center', alignItems: 'center', color: '#FFFFFF',fontWeight: 'bold', marginLeft:'13px', marginTop: '11px', marginBottom: '8px' }}>
                {first_inital} 
            </div>
        );
    }
    else {
        const initials = split_name[0].split('')[0].toUpperCase() + split_name[1].split('')[0].toUpperCase();
        return (
            <div style= {{width: size, height: size, borderRadius: '50%' ,display: 'flex', flexShrink: '0', backgroundColor: isAI? '#0F1419': '#1D9BF0',justifyContent: 'center', alignItems: 'center', color: '#FFFFFF',fontWeight: 'bold' ,marginLeft:'13px', marginTop: '11px', marginBottom: '8px' }}>
                {initials} 
            </div>
        );
    }
}

export default UserAvatar;