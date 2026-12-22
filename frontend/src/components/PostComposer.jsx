import { useState } from "react";

function PostComposer ({placeholder= "What's happening?", buttonLabel='Post', onPostSubmit}) {

    const[text,setText] = useState('');
    const[error,setError] = useState('');
    const[submitting,setSubmitting] = useState(false);

    const remaining = 280-text.length;

    const handleSubmit= async (e) => {
        e.preventDefault();
        setError('');
    
        if(!text.trim()) {
            setError('Post cannot be empty');
            return;
        }
        else if(text.length>280) {
            setError('Maximum 280 characters allowed');
            return;
        }

        try {
            setSubmitting(true);
            await onPostSubmit(text.trim());
            setText('');
        }

        catch(err) {
            setError(err.message || 'Failed to Post');
        }

        finally {
            setSubmitting(false);
        }
     
    }

    return (
        <form onSubmit={handleSubmit} >
          {remaining<=20 && <span style={{color:'#FF0000'}}>{remaining}</span> }
          {remaining>20 && <span style={{color:'#000000'}}>{remaining}</span> }
            <textarea value={text} onChange={(e)=>setText(e.target.value)} maxLength={280} placeholder={placeholder}>
            </textarea>
            {error && <p className="error-text"> {error} </p>}
            <button type="submit" disabled={!text.trim() || remaining < 0 || submitting} style= {{backgroundColor:'#1D9BF0',color:'#FFFFFF'}}>
                {buttonLabel}
            </button>
        </form>
    );
}

export default PostComposer;