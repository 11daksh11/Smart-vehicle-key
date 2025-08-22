const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("VehicleKey", function () {
  let VehicleKey;
  let vehicleKey;
  let owner;
  let user1;
  let user2;
  let user3;

  beforeEach(async function () {
    [owner, user1, user2, user3] = await ethers.getSigners();
    
    VehicleKey = await ethers.getContractFactory("VehicleKey");
    vehicleKey = await VehicleKey.deploy();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await vehicleKey.owner()).to.equal(owner.address);
    });

    it("Should start with vehicle locked", async function () {
      expect(await vehicleKey.getVehicleStateString()).to.equal("LOCKED");
    });

    it("Should authorize owner by default", async function () {
      expect(await vehicleKey.checkAuthorization(owner.address)).to.be.true;
    });
  });

  describe("Authorization", function () {
    it("Should authorize a new user", async function () {
      await vehicleKey.authorizeUser(user1.address, 1, 0); // PRIMARY_DRIVER, permanent
      expect(await vehicleKey.checkAuthorization(user1.address)).to.be.true;
    });

    it("Should revoke user authorization", async function () {
      await vehicleKey.authorizeUser(user1.address, 1, 0);
      await vehicleKey.revokeUser(user1.address);
      expect(await vehicleKey.checkAuthorization(user1.address)).to.be.false;
    });

    it("Should not allow non-owner to authorize users", async function () {
      await expect(
        vehicleKey.connect(user1).authorizeUser(user2.address, 1, 0)
      ).to.be.revertedWith("VehicleKey: Only owner or primary driver");
    });
  });

  describe("Vehicle Controls", function () {
    beforeEach(async function () {
      await vehicleKey.authorizeUser(user1.address, 1, 0);
    });

    it("Should unlock vehicle", async function () {
      await vehicleKey.connect(user1).unlockVehicle();
      expect(await vehicleKey.getVehicleStateString()).to.equal("UNLOCKED");
    });

    it("Should start vehicle after unlocking", async function () {
      await vehicleKey.connect(user1).unlockVehicle();
      await vehicleKey.connect(user1).startVehicle();
      expect(await vehicleKey.getVehicleStateString()).to.equal("STARTED");
    });

    it("Should stop vehicle", async function () {
      await vehicleKey.connect(user1).unlockVehicle();
      await vehicleKey.connect(user1).startVehicle();
      await vehicleKey.connect(user1).stopVehicle();
      expect(await vehicleKey.getVehicleStateString()).to.equal("UNLOCKED");
    });

    it("Should lock vehicle", async function () {
      await vehicleKey.connect(user1).unlockVehicle();
      await vehicleKey.connect(user1).lockVehicle();
      expect(await vehicleKey.getVehicleStateString()).to.equal("LOCKED");
    });

    it("Should not allow unauthorized user to control vehicle", async function () {
      await expect(
        vehicleKey.connect(user2).unlockVehicle()
      ).to.be.revertedWith("VehicleKey: Not authorized");
    });

    it("Should not start vehicle when locked", async function () {
      await expect(
        vehicleKey.connect(user1).startVehicle()
      ).to.be.revertedWith("VehicleKey: Vehicle must be unlocked first");
    });
  });

  describe("Emergency Stop", function () {
    beforeEach(async function () {
      await vehicleKey.authorizeUser(user1.address, 1, 0);
      await vehicleKey.connect(user1).unlockVehicle();
      await vehicleKey.connect(user1).startVehicle();
    });

    it("Should emergency stop vehicle", async function () {
      await vehicleKey.connect(user1).emergencyStop();
      expect(await vehicleKey.getVehicleStateString()).to.equal("LOCKED");
    });
  });
});
