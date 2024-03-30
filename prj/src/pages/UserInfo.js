import { useUser } from "../context/UserContext";

export default function UserInfo() {
    const {user} = useUser();

    return (
        <div className="centered-center">{user.id}</div>
    );
}