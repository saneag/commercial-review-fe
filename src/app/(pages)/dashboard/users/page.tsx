'use client';

import { useState } from 'react';

import { format } from 'date-fns';
import { Users } from 'lucide-react';

import TimeoutUserDialog from '@/app/components/adminDashboard/TimeoutUserDialog';
import SimplePagination from '@/app/components/pagination/SimplePagination';
import SearchInput from '@/app/components/SearchInput';
import TimeoutGuard from '@/app/components/TimeoutGuard';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import { Skeleton } from '@/app/components/ui/skeleton';
import { Textarea } from '@/app/components/ui/textarea';
import { dashboardRoles } from '@/app/constants/routes';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import RoleGuard from '@/app/providers/RoleGuard';
import {
  useBanUserMutation,
  useChangeUserRoleMutation,
  useDeleteAdminUserMutation,
  useGetAdminUsersQuery,
  useLiftTimeoutMutation,
  useTimeoutUserMutation,
  useUnbanUserMutation,
} from '@/app/redux/features/adminUserApi/adminUserApi';
import { useAppSelector } from '@/app/redux/store';
import { UserRoleEnum, userRoleToText } from '@/app/types/enums/UserRoleEnum';
import { AdminUserType } from '@/app/types/user/AdminUserType';
import { showToastSuccess } from '@/app/utils/showToastMessage';

const PAGE_SIZE = 10;
const ALL = 'all';

const assignableRoles = [
  UserRoleEnum.USER,
  UserRoleEnum.BUSINESSMAN,
  UserRoleEnum.ADMIN,
  UserRoleEnum.SUPER_ADMIN,
];

type UserAction = { type: 'ban' | 'delete'; user: AdminUserType };

function UsersPage() {
  const currentUserId = useAppSelector((state) => state.user.user?.id);
  const [pageNumber, setPageNumber] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [role, setRole] = useState(ALL);
  const [bannedFilter, setBannedFilter] = useState(ALL);
  const [action, setAction] = useState<UserAction | null>(null);
  const [banReason, setBanReason] = useState('');
  const [timingOut, setTimingOut] = useState<AdminUserType | null>(null);
  const { isTimedOut } = useIsTimedOut();

  const { data, isLoading } = useGetAdminUsersQuery({
    pageNumber,
    pageSize: PAGE_SIZE,
    search: search || undefined,
    role: role === ALL ? undefined : Number(role),
    isBanned: bannedFilter === ALL ? undefined : bannedFilter === 'banned',
  });
  const [changeRole] = useChangeUserRoleMutation();
  const [ban, { isLoading: isBanning }] = useBanUserMutation();
  const [unban] = useUnbanUserMutation();
  const [timeoutUser, { isLoading: isTimingOut }] = useTimeoutUserMutation();
  const [liftTimeout] = useLiftTimeoutMutation();
  const [deleteUser, { isLoading: isDeleting }] = useDeleteAdminUserMutation();

  const closeAction = () => {
    setAction(null);
    setBanReason('');
  };

  const handleRoleChange = async (user: AdminUserType, value: string) => {
    try {
      await changeRole({ id: user.id, role: Number(value) }).unwrap();
      showToastSuccess('Role updated');
    } catch (error) {}
  };

  const handleUnban = async (user: AdminUserType) => {
    try {
      await unban(user.id).unwrap();
      showToastSuccess('User unbanned');
    } catch (error) {}
  };

  const handleLiftTimeout = async (user: AdminUserType) => {
    try {
      await liftTimeout(user.id).unwrap();
      showToastSuccess('Timeout lifted');
    } catch (error) {}
  };

  const handleTimeout = async (
    durationHours: number | null,
    reason: string
  ) => {
    if (!timingOut) return;

    try {
      await timeoutUser({ id: timingOut.id, durationHours, reason }).unwrap();
      showToastSuccess('User timed out');
      setTimingOut(null);
    } catch (error) {}
  };

  const handleConfirm = async () => {
    if (!action) return;

    try {
      if (action.type === 'ban') {
        await ban({
          id: action.user.id,
          reason: banReason.trim(),
        }).unwrap();
        showToastSuccess('User banned');
      } else {
        await deleteUser(action.user.id).unwrap();
        showToastSuccess('User deleted');
      }
      closeAction();
    } catch (error) {}
  };

  const changeFilter = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setPageNumber(1);
  };

  return (
    <div className='my-10 space-y-4'>
      <h1 className='flex items-center gap-2 text-3xl'>
        <Users />
        Users
      </h1>

      <div className='flex flex-wrap gap-3'>
        <div className='w-full max-w-sm'>
          <SearchInput
            search={searchInput}
            setSearch={setSearchInput}
            onSearch={(value) => {
              setSearch(value.trim());
              setPageNumber(1);
            }}
            placeholder='Search by name or email'
          />
        </div>
        <Select value={role} onValueChange={changeFilter(setRole)}>
          <SelectTrigger className='w-44 bg-white' aria-label='Role'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All roles</SelectItem>
            {assignableRoles.map((value) => (
              <SelectItem key={value} value={String(value)}>
                {userRoleToText(value)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={bannedFilter}
          onValueChange={changeFilter(setBannedFilter)}
        >
          <SelectTrigger className='w-44 bg-white' aria-label='Ban state'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All users</SelectItem>
            <SelectItem value='banned'>Banned</SelectItem>
            <SelectItem value='active'>Not banned</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isLoading && (
        <div className='space-y-3' aria-hidden>
          <Skeleton className='h-14 w-full rounded-xl' />
          <Skeleton className='h-14 w-full rounded-xl' />
          <Skeleton className='h-14 w-full rounded-xl' />
        </div>
      )}

      {data && data.items.length === 0 && (
        <div className='flex flex-col items-center gap-2 rounded-xl bg-white py-16 text-gray-500'>
          <Users size={40} />
          <p>No users found</p>
        </div>
      )}

      {data && data.items.length > 0 && (
        <div className='overflow-x-auto rounded-xl bg-white'>
          <table className='w-full text-left text-sm'>
            <thead className='border-b text-gray-500'>
              <tr>
                <th className='p-3'>User</th>
                <th className='p-3'>Role</th>
                <th className='p-3'>Joined</th>
                <th className='p-3'>Status</th>
                <th className='p-3 text-right'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((user) => {
                const isSelf = user.id === currentUserId;

                return (
                  <tr key={user.id} className='border-b align-middle'>
                    <td className='p-3'>
                      <p className='font-semibold'>
                        {user.firstName} {user.lastName}
                      </p>
                      <p className='text-gray-500'>{user.email}</p>
                    </td>
                    <td className='p-3'>
                      <Select
                        value={String(user.role)}
                        disabled={isSelf || isTimedOut}
                        onValueChange={(value) => handleRoleChange(user, value)}
                      >
                        <SelectTrigger
                          className='w-40'
                          aria-label={`Role of ${user.email}`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {assignableRoles.map((value) => (
                            <SelectItem key={value} value={String(value)}>
                              {userRoleToText(value)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className='whitespace-nowrap p-3'>
                      {format(new Date(user.createdDate), 'dd.MM.yyyy')}
                    </td>
                    <td className='space-y-1 p-3'>
                      {user.isBanned ? (
                        <Badge
                          variant='destructive'
                          title={user.banReason ?? undefined}
                        >
                          Banned
                        </Badge>
                      ) : (
                        <Badge className='bg-[#1db354] hover:bg-[#1db354]'>
                          Active
                        </Badge>
                      )}
                      {user.timeout && (
                        <Badge
                          className='block w-fit bg-amber-500 hover:bg-amber-500'
                          title={user.timeout.reason}
                        >
                          {user.timeout.until
                            ? `Timeout until ${format(new Date(user.timeout.until), 'dd.MM.yyyy HH:mm')}`
                            : 'Timeout (no expiry)'}
                        </Badge>
                      )}
                    </td>
                    <td className='p-3'>
                      <div className='flex justify-end gap-2'>
                        <TimeoutGuard>
                          {user.timeout ? (
                            <Button
                              size='sm'
                              variant='outline'
                              disabled={isTimedOut}
                              onClick={() => handleLiftTimeout(user)}
                            >
                              Lift timeout
                            </Button>
                          ) : (
                            <Button
                              size='sm'
                              variant='outline'
                              disabled={isSelf || isTimedOut}
                              onClick={() => setTimingOut(user)}
                            >
                              Timeout
                            </Button>
                          )}
                        </TimeoutGuard>
                        <TimeoutGuard>
                          {user.isBanned ? (
                            <Button
                              size='sm'
                              variant='outline'
                              disabled={isTimedOut}
                              onClick={() => handleUnban(user)}
                            >
                              Unban
                            </Button>
                          ) : (
                            <Button
                              size='sm'
                              variant='outline'
                              disabled={isSelf || isTimedOut}
                              onClick={() => setAction({ type: 'ban', user })}
                            >
                              Ban
                            </Button>
                          )}
                        </TimeoutGuard>
                        <TimeoutGuard>
                          <Button
                            size='sm'
                            variant='destructive'
                            disabled={isSelf || isTimedOut}
                            onClick={() => setAction({ type: 'delete', user })}
                          >
                            Delete
                          </Button>
                        </TimeoutGuard>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {data && <SimplePagination data={data} onPageChange={setPageNumber} />}

      {timingOut && (
        <TimeoutUserDialog
          open
          description={`${timingOut.email} will be able to browse but not post or edit.`}
          isPending={isTimingOut}
          onClose={() => setTimingOut(null)}
          onConfirm={handleTimeout}
        />
      )}
      <Dialog
        open={action !== null}
        onOpenChange={(open) => {
          if (!open) closeAction();
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {action?.type === 'ban' ? 'Ban this user?' : 'Delete this user?'}
            </DialogTitle>
            <DialogDescription>
              {action?.type === 'ban'
                ? `${action.user.email} will be unable to log in.`
                : `${action?.user.email} and their data will be deleted permanently.`}
            </DialogDescription>
          </DialogHeader>
          {action?.type === 'ban' && (
            <Textarea
              value={banReason}
              maxLength={500}
              placeholder='Reason'
              onChange={(event) => setBanReason(event.target.value)}
            />
          )}
          <DialogFooter>
            <Button variant='outline' onClick={closeAction}>
              Cancel
            </Button>
            <Button
              variant='destructive'
              disabled={
                isBanning ||
                isDeleting ||
                (action?.type === 'ban' && !banReason.trim())
              }
              onClick={handleConfirm}
            >
              {action?.type === 'ban' ? 'Ban user' : 'Delete user'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default RoleGuard(UsersPage, dashboardRoles.users);
