import {useState} from 'react';
import { useNavigate } from 'react-router-dom';

const MailboxForm = ({addBox}) => {
    const [formData, setFormData] = useState({
        boxOwner: '',
        boxSize: '',
    })
    const navigate = useNavigate();
     
    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        addBox(formData);
        navigate('/mailboxes');
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1>New Mailbox</h1>
        <label>Enter a Boxholder: </label>
        <input type="text" name="boxOwner" value={formData.boxOwner} onChange={handleChange} required/>
        <br />
        <label>Select a Box Size: </label>
        <select name="boxSize" id="boxSize" value={formData.boxSize} onChange={handleChange} required>
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default MailboxForm;
