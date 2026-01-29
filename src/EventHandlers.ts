import {
  Diary,
  type DiaryUpdated,
  type OwnershipTransferred,
  type PremiumStatusChanged,
  type RewardIssued,
} from "generated";

Diary.DiaryUpdated.handler(async ({ event, context }) => {
  const entity: DiaryUpdated = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    user: event.params.user,
    cid: event.params.cid,
    eventTimestamp: event.params.timestamp,
  };
  context.DiaryUpdated.set(entity);
});

Diary.OwnershipTransferred.handler(async ({ event, context }) => {
  const entity: OwnershipTransferred = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    previousOwner: event.params.previousOwner,
    newOwner: event.params.newOwner,
  };
  context.OwnershipTransferred.set(entity);
});

Diary.PremiumStatusChanged.handler(async ({ event, context }) => {
  const entity: PremiumStatusChanged = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    user: event.params.user,
    isPremium: event.params.isPremium,
  };
  context.PremiumStatusChanged.set(entity);
});

Diary.RewardIssued.handler(async ({ event, context }) => {
  const entity: RewardIssued = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    user: event.params.user,
    amount: event.params.amount,
  };
  context.RewardIssued.set(entity);
});
