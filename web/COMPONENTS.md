# Component Inventory & Props

## 1. TopNav

**File**: `src/components/layout/TopNav.jsx`
**Description**: Primary top navigation bar with breadcrumbs and user profile.
**Props**:

- `breadcrumbs`: `Array<{ label: string, href?: string }>` - List of breadcrumb items.
- `user`: `User` - Current authenticated user object.
- `onLogout`: `() => void` - Callback for logout action.

## 2. Sidebar

**File**: `src/components/layout/Sidebar.jsx`
**Description**: Collapsible vertical navigation menu.
**Props**:

- `isOpen`: `boolean` - Whether sidebar is expanded.
- `onToggle`: `() => void` - Callback to toggle sidebar.
- `items`: `Array<{ label: string, icon: Icon, href: string }>` - Navigation items.

## 3. MapCanvas

**File**: `src/components/maps/MapCanvas.jsx`
**Description**: Core canvas for displaying maps with pan/zoom and overlays.
**Props**:

- `imageUrl`: `string` - URL of the map image.
- `hotspots`: `Array<Hotspot>` - List of hotspots to overlay.
- `onHotspotClick`: `(id: string) => void` - Callback when a hotspot is clicked.
- `children`: `ReactNode` - Optional children (e.g., drawing layer).

## 4. CropperModal

**File**: `src/components/maps/CropperModal.jsx`
**Description**: Modal for 4-point perspective cropping.
**Props**:

- `isOpen`: `boolean` - Whether modal is visible.
- `imageFile`: `File` - The file to crop.
- `onClose`: `() => void` - Callback to close modal without saving.
- `onComplete`: `(croppedBlob: Blob) => void` - Callback with the resulting image.

## 5. CommitteesTable

**File**: `src/components/committees/CommitteesTable.jsx`
**Description**: Sortable/filterable table for committee management.
**Props**:

- `committees`: `Array<Committee>` - Data to display.
- `isLoading`: `boolean` - Loading state.
- `onApprove`: `(id: string) => void` - Action callback.
- `onDeny`: `(id: string) => void` - Action callback.

## 6. EventCreatorForm

**File**: `src/components/events/EventCreatorForm.jsx`
**Description**: Form to create new events.
**Props**:

- `hotspots`: `Array<Hotspot>` - Available hotspots for selection.
- `onSubmit`: `(data: EventData) => Promise<void>` - Submission handler.
- `isLoading`: `boolean` - Submission state.

## 7. StatusBadge

**File**: `src/components/common/StatusBadge.jsx`
**Description**: Consistent status indicator.
**Props**:

- `status`: `'pending' | 'approved' | 'rejected' | 'active'` - Status variant.
- `label`: `string` - Optional custom label (defaults to status).
