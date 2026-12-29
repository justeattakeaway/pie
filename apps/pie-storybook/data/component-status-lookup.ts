import componentStatusesJson from '@justeattakeaway/pie-monorepo-utils/dist/component-statuses.json';
import { tagVariantToStatusMap } from './tag-variants-to-statuses-map';

export const componentStatuses: Record<string, string> = componentStatusesJson;

type SidebarEntry = { id: string; parent?: string };

// Component entries live directly under the "Components" root, so their Storybook id is
// "components-" followed by the sanitised title segment. For example "Components/Text Input"
// produces "components-text-input", which maps to the "pie-text-input" package.
export const packageNameFromComponentId = (id: string): string | undefined => (
    id.startsWith('components-') ? `pie-${id.replace('components-', '')}` : undefined
);

// Entries that contain a nested title (e.g. "Components/Button/CSS Only") are demoted to a
// group by Storybook, so we match on the parent rather than the entry type. This also keeps
// nested groups, stories and docs entries untagged.
export const getComponentStatus = ({ id, parent }: SidebarEntry): string | undefined => {
    if (parent !== 'components') {
        return undefined;
    }

    const packageName = packageNameFromComponentId(id);

    return packageName ? componentStatuses[packageName] : undefined;
};

export const getStatusVariant = (status?: string): string | undefined => (
    status ? tagVariantToStatusMap[status] : undefined
);
