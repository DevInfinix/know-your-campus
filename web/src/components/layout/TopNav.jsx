import { Button, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { Menu, Bell } from 'lucide-react';
import useStore from '../../store/useStore';
import { auth } from '../../lib/firebase';

const TopNav = () => {
  const { toggleSidebar, user } = useStore();

  return (
    <header className="h-16 bg-surface border-b border-white/10 flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-4">
        <Button isIconOnly variant="light" onPress={toggleSidebar}>
          <Menu className="text-gray-400" />
        </Button>
        {/* Breadcrumbs could go here */}
      </div>

      <div className="flex items-center gap-4">
        <Button isIconOnly variant="light" radius="full">
            <Bell size={20} className="text-gray-400" />
        </Button>
        
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              as="button"
              className="transition-transform"
              src={user?.photoURL}
              name={user?.displayName || "User"}
              size="sm"
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile" className="h-14 gap-2">
              <p className="font-semibold">Signed in as</p>
              <p className="font-semibold">{user?.email}</p>
            </DropdownItem>
            <DropdownItem key="logout" color="danger" onPress={() => auth.signOut()}>
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
    </header>
  );
};

export default TopNav;
