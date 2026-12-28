import {Avatar, Text} from "@fluentui/react-components";
import {PersonRegular} from "@fluentui/react-icons";
import {useSeatPictureStyles} from "./SeatPictureStyles.tsx";

const TEAM_SEATS = ["first", "second", "third"] as const;
const GUESTS = Array.from({length: 12}, (_, index) => index + 1);

export function SeatPicture()
{
    const styles = useSeatPictureStyles();

    return (
        <div
            id="pricing-seat-picture"
            className={styles.picture}
            aria-hidden="true"
        >
            <div
                id="pricing-team"
                className={styles.group}
            >
                <div
                    id="pricing-team-people"
                    className={styles.people}
                >
                    {TEAM_SEATS.map((seat) => (
                        <Avatar
                            id={`pricing-team-${seat}`}
                            key={seat}
                            size={40}
                            color="brand"
                            icon={<PersonRegular id={`pricing-team-${seat}-icon`}/>}
                        />
                    ))}
                </div>
                <Text
                    id="pricing-team-label"
                    className={styles.label}
                >
                    Your team
                </Text>
            </div>
            <div
                id="pricing-guests"
                className={styles.group}
            >
                <div
                    id="pricing-guests-people"
                    className={styles.guests}
                >
                    {GUESTS.map((guest) => (
                        <span
                            id={`pricing-guest-${guest}`}
                            key={guest}
                            className={styles.guest}
                        />
                    ))}
                </div>
                <div
                    id="pricing-guests-caption"
                    className={styles.caption}
                >
                    <Text
                        id="pricing-guests-label"
                        className={styles.label}
                    >
                        Clients and partners
                    </Text>
                    <span
                        id="pricing-guests-price"
                        className={styles.price}
                    >
                        R0
                    </span>
                </div>
            </div>
        </div>
    );
}
