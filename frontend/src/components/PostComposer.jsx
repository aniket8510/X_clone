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

        if(!window.confirm('Are you sure you want to post this?')) {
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
        <form onSubmit={handleSubmit} className="post-composer">
            <textarea value={text} onChange={(e)=>setText(e.target.value)} maxLength={280} placeholder={placeholder}>
            </textarea>
            {error && <p className="error-text"> {error} </p>}
            <div className="composer-footer">
                <span className={remaining <= 20 ? 'char-count char-count-warn' : 'char-count'}>{remaining}</span>
                <button type="submit" disabled={!text.trim() || remaining < 0 || submitting} style= {{backgroundColor:'#1D9BF0',color:'#FFFFFF'}}>
                    {buttonLabel}
                </button>
            </div>
        </form>
    );
}

export default PostComposer;