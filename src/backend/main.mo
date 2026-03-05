import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

actor {
  type ContactSubmission = {
    name : Text;
    company : Text;
    email : Text;
    phone : Text;
    serviceRequired : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let submissions = Map.empty<Principal, ContactSubmission>();

  public shared ({ caller }) func submitContactForm(
    name : Text,
    company : Text,
    email : Text,
    phone : Text,
    serviceRequired : Text,
    message : Text,
  ) : async () {
    let submission : ContactSubmission = {
      name;
      company;
      email;
      phone;
      serviceRequired;
      message;
      timestamp = Time.now();
    };
    submissions.add(caller, submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    submissions.values().toArray();
  };

  public query ({ caller }) func getTotalInquiries() : async Nat {
    submissions.size();
  };

  public query ({ caller }) func getSubmission(user : Principal) : async ContactSubmission {
    switch (submissions.get(user)) {
      case (null) { Runtime.trap("Contact submission does not exist") };
      case (?submission) { submission };
    };
  };
};
