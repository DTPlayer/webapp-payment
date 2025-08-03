import { CalendarIcon } from "@/components/CalendarIcon";
import { Page } from "@/components/Page";
import { Avatar, Badge, Cell, List } from "@telegram-apps/telegram-ui";

export const IndexPage = () => {
    return (
        <Page back={false}>
            <List>
                <Cell
                    className="cell-no-interaction"
                    after={<Badge type="number">99</Badge>}
                    before={<Avatar size={48} children={<CalendarIcon/>} color="var(--tg-theme-text-color)" />}
                    description="Description"
                    subhead="Subhead"
                    subtitle="Subtitle"
                    titleBadge={<Badge type="dot" />}
                    >
                    Title
                </Cell>
            </List>
        </Page>
    )
};