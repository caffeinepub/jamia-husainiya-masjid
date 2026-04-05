import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // ========== TYPES ==========
  type PrayerTimes = {
    fajr : Text;
    dhuhr : Text;
    asr : Text;
    maghrib : Text;
    isha : Text;
    jumuah : Text; // Friday prayer
    date : Text;
  };

  type Notice = {
    id : Nat;
    title : Text;
    body : Text;
    date : Text;
  };

  type Event = {
    id : Nat;
    title : Text;
    description : Text;
    date : Text;
  };

  public type UserProfile = {
    name : Text;
  };

  // ========== COMPARISON MODULES ==========
  module Notice {
    func compareByRaw(notice1 : Notice, notice2 : Notice) : Order.Order {
      Text.compare(notice1.date, notice2.date);
    };
    public func compareByDate(notice1 : Notice, notice2 : Notice) : Order.Order {
      Text.compare(notice1.date, notice2.date);
    };
    public func compareById(notice1 : Notice, notice2 : Notice) : Order.Order {
      Nat.compare(notice1.id, notice2.id);
    };
  };

  module Event {
    public func compare(event1 : Event, event2 : Event) : Order.Order {
      Text.compare(event1.date, event2.date);
    };

    public func compareById(event1 : Event, event2 : Event) : Order.Order {
      Nat.compare(event1.id, event2.id);
    };
  };

  // ========== AUTHORIZATION ==========
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ========== STATE VARIABLES ==========
  let prayerTimesMap = Map.empty<Text, PrayerTimes>();
  let notices = Map.empty<Nat, Notice>();
  let events = Map.empty<Nat, Event>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextNoticeId = 0;
  var nextEventId = 0;

  // ========== USER PROFILES ==========
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user: Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // ========== PRAYER TIMES ==========
  public shared ({ caller }) func updatePrayerTimes(date : Text, times : PrayerTimes) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update prayer times");
    };
    prayerTimesMap.add(date, times);
  };

  public query func getPrayerTimes(date : Text) : async ?PrayerTimes {
    prayerTimesMap.get(date);
  };

  public query func getAllPrayerTimes() : async [PrayerTimes] {
    prayerTimesMap.values().toArray();
  };

  // ========== NOTICES ==========
  public shared ({ caller }) func addNotice(title : Text, body : Text) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add notices");
    };
    let id = nextNoticeId;
    let notice : Notice = {
      id;
      title;
      body;
      date = Time.now().toText();
    };
    notices.add(id, notice);
    nextNoticeId += 1;
    id;
  };

  public shared ({ caller }) func updateNotice(id : Nat, title : Text, body : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update notices");
    };
    switch (notices.get(id)) {
      case (null) { Runtime.trap("Notice does not exist") };
      case (?existing) {
        let updated : Notice = {
          id;
          title;
          body;
          date = existing.date;
        };
        notices.add(id, updated);
      };
    };
  };

  public shared ({ caller }) func deleteNotice(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete notices");
    };
    if (notices.get(id) == null) { Runtime.trap("Notice does not exist") };
    notices.remove(id);
  };

  public query func getNotice(id : Nat) : async ?Notice {
    notices.get(id);
  };

  public query func getAllNotices() : async [Notice] {
    notices.values().toArray().sort(Notice.compareByDate);
  };

  // ========== EVENTS ==========
  public shared ({ caller }) func addEvent(title : Text, description : Text, date : Text) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add events");
    };
    let id = nextEventId;
    let event : Event = {
      id;
      title;
      description;
      date;
    };
    events.add(id, event);
    nextEventId += 1;
    id;
  };

  public shared ({ caller }) func updateEvent(id : Nat, title : Text, description : Text, date : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update events");
    };
    switch (events.get(id)) {
      case (null) { Runtime.trap("Event does not exist") };
      case (?existing) {
        let updated : Event = {
          id;
          title;
          description;
          date;
        };
        events.add(id, updated);
      };
    };
  };

  public shared ({ caller }) func deleteEvent(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete events");
    };
    if (events.get(id) == null) { Runtime.trap("Event does not exist") };
    events.remove(id);
  };

  public query func getEvent(id : Nat) : async ?Event {
    events.get(id);
  };

  public query func getAllEvents() : async [Event] {
    events.values().toArray().sort();
  };
};
