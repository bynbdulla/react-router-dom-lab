// .mail-box use it for css
import { Link } from "react-router-dom";

const MailboxList = ({ mailboxes }) => {
  return (
    <main>
      <h1>Mailbox List</h1>
      <div className="mail-box">
        {mailboxes.map((mailbox) => (
          <Link key={mailbox._id} to={`/mailboxes/${mailbox._id}`}>
            <div className="mail-box">
              <p>Mailbox {mailbox._id}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default MailboxList;
