import {Button, Text, Tooltip} from "@fluentui/react-components";
import {PhoneAddIcon, PhoneEditIcon} from "../../../../components/IconBundles.tsx";

interface ProfileOverviewPhoneRowProps
{
    phoneNumber: string | undefined;
    onEditPhone: () => void;
}

const ProfileOverviewPhoneRow = (
    {
        phoneNumber,
        onEditPhone,
    }: ProfileOverviewPhoneRowProps
) =>
{
    const hasPhoneNumber = !!phoneNumber;

    return <div id={"profile-overview-phone-row"}>
        {hasPhoneNumber ? <>
                <Tooltip content="Edit phone number"
                         relationship={"label"}>
                    <Button
                        id={"button-edit-phone"}
                        appearance={"subtle"}
                        shape={"circular"}
                        size={"small"}
                        icon={<PhoneEditIcon/>}
                        onClick={onEditPhone}
                    />
                </Tooltip>
                <Text id={"profile-overview-phone-value"}
                      size={300}>{phoneNumber}</Text>
            </> :
            <Button
                id={"button-add-phone-number"}
                appearance={"secondary"}
                shape={"circular"}
                size={"small"}
                icon={<PhoneAddIcon/>}
                onClick={onEditPhone}>
                Add phone number
            </Button>
        }
    </div>;
};

export default ProfileOverviewPhoneRow;
