import { read } from "../model/User";

export default function UserInfo() {
    const user = read();

    return (
        <div className="centered-center">User-Id:<br/> {user.id}</div>
    );
}