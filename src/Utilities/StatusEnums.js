class Status {
  static TO_DO = "to-do";
  static SYSTEM_DESIGN = "system-design";
  static DEVELOPMENT = "dev";
  static TESTING = "testing";
  static CANARY = "canary";
  static FULL_ROLLOUT = "full-rollout";

  Status() {}

  static getStatusList() {
    return [
      Status.CANARY,
      Status.DEVELOPMENT,
      Status.FULL_ROLLOUT,
      Status.SYSTEM_DESIGN,
      Status.TESTING,
      Status.TO_DO,
    ];
  }
}

module.exports = Status;
