import { useParams, Link } from "react-router-dom";

const MailboxDetails = (props) => {
  const { mailboxId } = useParams();
  const mailbox = props.mailboxes.find((box) => box._id === Number(mailboxId));
  if (!mailbox) {
    return <h2>Mailbox not found! </h2>;
  }

  return (
    <div>
      <h1>Mailbox Details</h1>
      <div>
        <h3>Details</h3>
        <p>Boxholder: {mailbox.boxOwner}</p>
        <p>Box Size: {mailbox.boxSize}</p>
      </div>
    </div>
  );
};
export default MailboxDetails;
