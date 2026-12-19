var NotificationStatus;
(function(NotificationStatus2) {
  NotificationStatus2["SENT"] = "SENT";
  NotificationStatus2["FAILED"] = "FAILED";
  NotificationStatus2["PENDING"] = "PENDING";
  NotificationStatus2["RETRY"] = "RETRY";
})(NotificationStatus || (NotificationStatus = {}));
var NotificationChannel;
(function(NotificationChannel2) {
  NotificationChannel2["EMAIL"] = "EMAIL";
  NotificationChannel2["IN_APP"] = "IN_APP";
  NotificationChannel2["SMS"] = "SMS";
  NotificationChannel2["WEBHOOK"] = "WEBHOOK";
})(NotificationChannel || (NotificationChannel = {}));
export {
  NotificationStatus,
  NotificationChannel
};
