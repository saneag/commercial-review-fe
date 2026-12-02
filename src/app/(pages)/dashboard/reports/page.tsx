'use client';

import { useState } from 'react';

import { format } from 'date-fns';
import { Flag } from 'lucide-react';
import Link from 'next/link';

import TimeoutUserDialog from '@/app/components/adminDashboard/TimeoutUserDialog';
import SimplePagination from '@/app/components/pagination/SimplePagination';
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
import { useUnbanUserMutation } from '@/app/redux/features/adminUserApi/adminUserApi';
import {
  useDismissReportMutation,
  useGetReportsQuery,
  useResolveReportMutation,
} from '@/app/redux/features/reportApi/reportApi';
import {
  reportReasonToText,
  ReportResolutionEnum,
  reportResolutionToText,
  ReportResolveActionEnum,
  ReportStatusEnum,
  ReportTargetTypeEnum,
  reportTargetTypeToText,
  ReportType,
} from '@/app/types/report/ReportType';
import { showToastSuccess } from '@/app/utils/showToastMessage';

const PAGE_SIZE = 10;
const ALL = 'all';

const statusOptions = [
  { label: 'Open', value: ReportStatusEnum.Open },
  { label: 'Resolved', value: ReportStatusEnum.Resolved },
  { label: 'Dismissed', value: ReportStatusEnum.Dismissed },
];

const statusBadgeClass: Record<ReportStatusEnum, string> = {
  [ReportStatusEnum.Open]: 'bg-amber-500 hover:bg-amber-500',
  [ReportStatusEnum.Resolved]: 'bg-[#1db354] hover:bg-[#1db354]',
  [ReportStatusEnum.Dismissed]: 'bg-gray-500 hover:bg-gray-500',
};

const getBannableUserId = (report: ReportType) =>
  report.targetType === ReportTargetTypeEnum.User
    ? report.targetId
    : report.targetPreview?.ownerId;

function ReportsPage() {
  const [pageNumber, setPageNumber] = useState(1);
  const [status, setStatus] = useState<string>(String(ReportStatusEnum.Open));
  const [targetType, setTargetType] = useState<string>(ALL);
  const [banning, setBanning] = useState<ReportType | null>(null);
  const [banReason, setBanReason] = useState('');
  const [timingOut, setTimingOut] = useState<ReportType | null>(null);
  const { isTimedOut } = useIsTimedOut();

  const { data, isLoading } = useGetReportsQuery({
    pageNumber,
    pageSize: PAGE_SIZE,
    status: status === ALL ? undefined : Number(status),
    targetType: targetType === ALL ? undefined : Number(targetType),
  });
  const [dismiss, { isLoading: isDismissing }] = useDismissReportMutation();
  const [resolve, { isLoading: isResolving }] = useResolveReportMutation();
  const [unban, { isLoading: isUnbanning }] = useUnbanUserMutation();

  const handleDismiss = async (report: ReportType) => {
    try {
      await dismiss(report.id).unwrap();
      showToastSuccess('Report dismissed');
    } catch (error) {}
  };

  const handleDeleteContent = async (report: ReportType) => {
    try {
      await resolve({
        id: report.id,
        action: ReportResolveActionEnum.DeleteContent,
      }).unwrap();
      showToastSuccess('Content deleted');
    } catch (error) {}
  };

  const handleBan = async () => {
    if (!banning) return;

    try {
      await resolve({
        id: banning.id,
        action: ReportResolveActionEnum.BanUser,
        banReason: banReason.trim() || undefined,
      }).unwrap();
      showToastSuccess('User banned');
      setBanning(null);
      setBanReason('');
    } catch (error) {}
  };

  const handleTimeout = async (
    durationHours: number | null,
    reason: string
  ) => {
    if (!timingOut) return;

    try {
      await resolve({
        id: timingOut.id,
        action: ReportResolveActionEnum.TimeoutUser,
        banReason: reason,
        durationHours,
      }).unwrap();
      showToastSuccess('User timed out');
      setTimingOut(null);
    } catch (error) {}
  };

  const handleUnban = async (userId: number) => {
    try {
      await unban(userId).unwrap();
      showToastSuccess('User unbanned');
    } catch (error) {}
  };

  const changeFilter = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setPageNumber(1);
  };

  return (
    <div className='my-10 space-y-4'>
      <h1 className='flex items-center gap-2 text-3xl'>
        <Flag />
        Reports
      </h1>

      <div className='flex flex-wrap gap-3'>
        <Select value={status} onValueChange={changeFilter(setStatus)}>
          <SelectTrigger className='w-44 bg-white' aria-label='Status'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All statuses</SelectItem>
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={String(option.value)}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={targetType} onValueChange={changeFilter(setTargetType)}>
          <SelectTrigger className='w-44 bg-white' aria-label='Type'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All types</SelectItem>
            {Object.entries(reportTargetTypeToText).map(([value, text]) => (
              <SelectItem key={value} value={value}>
                {text}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading && (
        <div className='space-y-3' aria-hidden>
          <Skeleton className='h-24 w-full rounded-xl' />
          <Skeleton className='h-24 w-full rounded-xl' />
          <Skeleton className='h-24 w-full rounded-xl' />
        </div>
      )}

      {data && data.items.length === 0 && (
        <div className='flex flex-col items-center gap-2 rounded-xl bg-white py-16 text-gray-500'>
          <Flag size={40} />
          <p>No reports found</p>
        </div>
      )}

      {data && data.items.length > 0 && (
        <div className='overflow-x-auto rounded-xl bg-white'>
          <table className='w-full text-left text-sm'>
            <thead className='border-b text-gray-500'>
              <tr>
                <th className='p-3'>Content</th>
                <th className='p-3'>Reporter</th>
                <th className='p-3'>Reason</th>
                <th className='p-3'>Date</th>
                <th className='p-3'>Status</th>
                <th className='p-3 text-right'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((report) => {
                const bannableUserId = getBannableUserId(report);
                const isOpen = report.status === ReportStatusEnum.Open;

                return (
                  <tr key={report.id} className='border-b align-top'>
                    <td className='max-w-xs space-y-1 p-3'>
                      <Badge variant='outline'>
                        {reportTargetTypeToText[report.targetType]}
                      </Badge>
                      {report.targetPreview?.title &&
                        (report.targetType === ReportTargetTypeEnum.Business ? (
                          <Link
                            href={`/businesses/${report.targetId}`}
                            className='block font-semibold hover:underline'
                          >
                            {report.targetPreview.title}
                          </Link>
                        ) : (
                          <p className='font-semibold'>
                            {report.targetPreview.title}
                          </p>
                        ))}
                      {report.targetPreview?.text && (
                        <p className='line-clamp-3 whitespace-pre-wrap'>
                          {report.targetPreview.text}
                        </p>
                      )}
                      {!report.targetPreview && (
                        <p className='text-gray-500'>
                          Content no longer exists
                        </p>
                      )}
                      {report.targetPreview?.ownerName &&
                        report.targetType !== ReportTargetTypeEnum.User && (
                          <p className='text-gray-500'>
                            By {report.targetPreview.ownerName}
                          </p>
                        )}
                    </td>
                    <td className='p-3'>{report.reporter.name}</td>
                    <td className='max-w-xs space-y-1 p-3'>
                      <p>{reportReasonToText[report.reason]}</p>
                      {report.details && (
                        <p className='text-gray-500'>{report.details}</p>
                      )}
                    </td>
                    <td className='whitespace-nowrap p-3'>
                      {format(new Date(report.createdAt), 'dd.MM.yyyy HH:mm')}
                    </td>
                    <td className='space-y-1 p-3'>
                      <Badge className={statusBadgeClass[report.status]}>
                        {
                          statusOptions.find((o) => o.value === report.status)
                            ?.label
                        }
                      </Badge>
                      {!isOpen &&
                        report.resolution !== ReportResolutionEnum.None && (
                          <p className='text-gray-500'>
                            {reportResolutionToText[report.resolution]}
                          </p>
                        )}
                    </td>
                    <td className='p-3'>
                      <div className='flex flex-wrap justify-end gap-2'>
                        {isOpen && (
                          <>
                            <TimeoutGuard>
                              <Button
                                size='sm'
                                variant='outline'
                                disabled={isDismissing || isTimedOut}
                                onClick={() => handleDismiss(report)}
                              >
                                Dismiss
                              </Button>
                            </TimeoutGuard>
                            {report.targetType !==
                              ReportTargetTypeEnum.User && (
                              <TimeoutGuard>
                                <Button
                                  size='sm'
                                  variant='destructive'
                                  disabled={isResolving || isTimedOut}
                                  onClick={() => handleDeleteContent(report)}
                                >
                                  Delete content
                                </Button>
                              </TimeoutGuard>
                            )}
                            {bannableUserId && (
                              <>
                                <TimeoutGuard>
                                  <Button
                                    size='sm'
                                    variant='destructive'
                                    disabled={isTimedOut}
                                    onClick={() => setTimingOut(report)}
                                  >
                                    Timeout user
                                  </Button>
                                </TimeoutGuard>
                                <TimeoutGuard>
                                  <Button
                                    size='sm'
                                    variant='destructive'
                                    disabled={isTimedOut}
                                    onClick={() => setBanning(report)}
                                  >
                                    Ban user
                                  </Button>
                                </TimeoutGuard>
                              </>
                            )}
                          </>
                        )}
                        {report.resolution ===
                          ReportResolutionEnum.UserBanned &&
                          bannableUserId && (
                            <TimeoutGuard>
                              <Button
                                size='sm'
                                variant='outline'
                                disabled={isUnbanning || isTimedOut}
                                onClick={() => handleUnban(bannableUserId)}
                              >
                                Unban user
                              </Button>
                            </TimeoutGuard>
                          )}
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
          description={`${timingOut.targetPreview?.ownerName ?? 'The user'} will be able to browse but not post or edit, and the report will be resolved.`}
          isPending={isResolving}
          onClose={() => setTimingOut(null)}
          onConfirm={handleTimeout}
        />
      )}
      <Dialog
        open={banning !== null}
        onOpenChange={(open) => {
          if (!open) {
            setBanning(null);
            setBanReason('');
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ban this user?</DialogTitle>
            <DialogDescription>
              {banning?.targetPreview?.ownerName ?? 'The user'} will be unable
              to log in and the report will be resolved.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={banReason}
            maxLength={500}
            placeholder='Reason (optional)'
            onChange={(event) => setBanReason(event.target.value)}
          />
          <DialogFooter>
            <Button variant='outline' onClick={() => setBanning(null)}>
              Cancel
            </Button>
            <Button
              variant='destructive'
              disabled={isResolving}
              onClick={handleBan}
            >
              Ban user
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default RoleGuard(ReportsPage, dashboardRoles.reports);
